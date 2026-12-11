"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { spawnSync } = require("node:child_process");
const modulePath = path.resolve(__dirname, "../assets/store-hours.js");
const { getStoreStatus } = require(modulePath);

const opened = { state: "open", label: "Boutique ouverte", detail: "Jusqu’à 19 h" };
const closed = detail => ({ state: "closed", label: "Boutique fermée", detail });
const unknown = { state: "unknown", label: "Horaires boutique", detail: "Lun.–sam. 9 h–19 h" };

test("Ouverture à 9 h incluse et fermeture à 19 h exclue, heure de Paris", () => {
  const cases = [
    ["2026-12-11T07:59:59.999Z", closed("Ouverture à 9 h")],
    ["2026-12-11T08:00:00.000Z", opened],
    ["2026-12-11T17:59:59.999Z", opened],
    ["2026-12-11T18:00:00.000Z", closed("Ouverture demain à 9 h")],
    ["2026-12-12T08:00:00.000Z", opened],
    ["2026-12-12T18:00:00.000Z", closed("Ouverture lundi à 9 h")],
    ["2026-12-13T10:00:00.000Z", closed("Ouverture lundi à 9 h")],
    ["2026-12-13T23:00:00.000Z", closed("Ouverture à 9 h")],
    ["2026-12-14T08:00:00.000Z", opened]
  ];
  for (const [instant, expected] of cases) assert.deepEqual(getStoreStatus(new Date(instant)), expected, instant);
});

test("Le passage aux heures d'été et d'hiver conserve les horaires locaux", () => {
  const cases = [
    ["2026-07-10T06:59:59.999Z", closed("Ouverture à 9 h")],
    ["2026-07-10T07:00:00.000Z", opened],
    ["2026-07-10T17:00:00.000Z", closed("Ouverture demain à 9 h")],
    ["2026-03-27T07:00:00.000Z", closed("Ouverture à 9 h")],
    ["2026-03-29T00:59:59.999Z", closed("Ouverture lundi à 9 h")],
    ["2026-03-29T01:00:00.000Z", closed("Ouverture lundi à 9 h")],
    ["2026-03-30T07:00:00.000Z", opened],
    ["2026-10-23T07:00:00.000Z", opened],
    ["2026-10-25T00:59:59.999Z", closed("Ouverture lundi à 9 h")],
    ["2026-10-25T01:00:00.000Z", closed("Ouverture lundi à 9 h")],
    ["2026-10-26T07:00:00.000Z", closed("Ouverture à 9 h")],
    ["2026-10-26T08:00:00.000Z", opened]
  ];
  for (const [instant, expected] of cases) assert.deepEqual(getStoreStatus(new Date(instant)), expected, instant);
});

test("Le fuseau de l'appareil ne modifie pas l'état de la boutique", () => {
  for (const timezone of ["UTC", "America/Los_Angeles", "Asia/Tokyo"]) {
    const result = spawnSync(process.execPath, ["-e", `const {getStoreStatus}=require(${JSON.stringify(modulePath)});process.stdout.write(JSON.stringify(getStoreStatus(new Date('2026-12-11T08:00:00Z'))));`], {
      env: { ...process.env, TZ: timezone }, encoding: "utf8"
    });
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(JSON.parse(result.stdout), opened, timezone);
  }
});

test("Une date invalide ou un Intl indisponible garde un affichage neutre", () => {
  for (const date of [new Date(NaN), null, undefined, "2026-12-11T08:00:00Z"]) {
    assert.deepEqual(getStoreStatus(date), unknown);
  }
  const source = fs.readFileSync(modulePath, "utf8");
  for (const intl of [
    undefined,
    { DateTimeFormat: function () { throw new RangeError("Unsupported time zone"); } },
    { DateTimeFormat: function () { return { formatToParts: () => [] }; } }
  ]) {
    const context = { module: { exports: {} }, Date, Intl: intl };
    vm.runInNewContext(source, context);
    const actual = context.module.exports.getStoreStatus(new Date("2026-12-11T08:00:00Z"));
    assert.deepEqual(JSON.parse(JSON.stringify(actual)), unknown);
  }
});
