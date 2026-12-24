/* Carte vers la fiche et retour au filtre de la gamme ou aux résultats de recherche. */
(() => {
  'use strict';
  const paths = {
  "uploads/blond10ml.webp": "/recettes/origins-origin-s-blond/?ml=10",
  "uploads/origin-s-blond-50-ml.webp": "/recettes/origins-origin-s-blond/?ml=50",
  "uploads/blond-salt10ml.webp": "/recettes/origins-origin-s-blond-sel-de-nicotine/",
  "uploads/light10ml.webp": "/recettes/origins-origin-s-light/?ml=10",
  "uploads/origin-s-light-50-ml.webp": "/recettes/origins-origin-s-light/?ml=50",
  "uploads/light-salt10ml.webp": "/recettes/origins-origin-s-light-sel-de-nicotine/",
  "uploads/menthol10ml.webp": "/recettes/origins-origin-s-menthe/?ml=10",
  "uploads/origin-s-menthe-50-ml.webp": "/recettes/origins-origin-s-menthe/?ml=50",
  "uploads/menthol-salt10ml.webp": "/recettes/origins-origin-s-menthe-sel-de-nicotine/",
  "uploads/orient10ml.webp": "/recettes/origins-origin-s-orient/?ml=10",
  "uploads/orient-50ml.webp": "/recettes/origins-origin-s-orient/?ml=50",
  "uploads/orient-salt10ml.webp": "/recettes/origins-origin-s-orient-sel-de-nicotine/",
  "uploads/vanille10ml.webp": "/recettes/origins-origin-s-vanille/?ml=10",
  "uploads/vanille-50ml.webp": "/recettes/origins-origin-s-vanille/?ml=50",
  "uploads/vanille-salt10ml.webp": "/recettes/origins-origin-s-vanille-sel-de-nicotine/",
  "uploads/brun10ml.webp": "/recettes/origins-origin-s-brun/",
  "uploads/brun-salt10ml.webp": "/recettes/origins-origin-s-brun-sel-de-nicotine/",
  "uploads/dragon-addict.webp": "/recettes/flavourpower-addict-dragon-addict/?ml=10",
  "uploads/dragon-addict-50ml.webp": "/recettes/flavourpower-addict-dragon-addict/?ml=50",
  "uploads/frais-addict.webp": "/recettes/flavourpower-addict-frais-addict/?ml=10",
  "uploads/frais-addict-50ml.webp": "/recettes/flavourpower-addict-frais-addict/?ml=50",
  "uploads/ceris-addict.webp": "/recettes/flavourpower-addict-ceris-addict/?ml=10",
  "uploads/ceris-addict-50ml.webp": "/recettes/flavourpower-addict-ceris-addict/?ml=50",
  "uploads/nectar-addict-50ml.webp": "/recettes/flavourpower-addict-nectar-addict/",
  "uploads/usa-classics-50-50.webp": "/recettes/flavourpower-classiques-usa-classics/?ml=10",
  "uploads/usa-classics-50-50-50ml.webp": "/recettes/flavourpower-classiques-usa-classics/?ml=50",
  "uploads/virginie-classics-50-50.webp": "/recettes/flavourpower-classiques-virginie-classics/?ml=10",
  "uploads/virginie-classics-50-50-50ml.webp": "/recettes/flavourpower-classiques-virginie-classics/?ml=50",
  "uploads/akkad.webp": "/recettes/flavourpower-classiques-akkad/",
  "uploads/menthol-classic.webp": "/recettes/flavourpower-classiques-menthol/",
  "uploads/classic-spirit.webp": "/recettes/flavourpower-classiques-classic-spirit/",
  "uploads/usa-blend.webp": "/recettes/flavourpower-classiques-usa-blend/",
  "uploads/le-brun.webp": "/recettes/flavourpower-classiques-le-brun/",
  "uploads/le-corse.webp": "/recettes/flavourpower-classiques-le-corse/",
  "uploads/orient-classics.webp": "/recettes/flavourpower-classiques-orient-classics/",
  "uploads/american-mix.webp": "/recettes/flavourpower-classiques-american-mix/",
  "uploads/bull-drink.webp": "/recettes/flavourpower-energy-bull-drink/",
  "uploads/soda-cola.webp": "/recettes/flavourpower-energy-soda-cola/",
  "uploads/menthe-chlorophylle.webp": "/recettes/flavourpower-frais-menthe-chlorophylle/?ml=10",
  "uploads/menthe-chlorophylle-50ml.webp": "/recettes/flavourpower-frais-menthe-chlorophylle/?ml=50",
  "uploads/menthe-fraiche.webp": "/recettes/flavourpower-frais-menthe-fraiche/?ml=10",
  "uploads/menthe-fraiche-50-50-50ml.webp": "/recettes/flavourpower-frais-menthe-fraiche/?ml=50",
  "uploads/menthe-x-trem.webp": "/recettes/flavourpower-frais-menthe-x-trem/?ml=10",
  "uploads/menthe-x-trem-50-50-50ml.webp": "/recettes/flavourpower-frais-menthe-x-trem/?ml=50",
  "uploads/reglifresh-50-50.webp": "/recettes/flavourpower-frais-regli-fresh/",
  "uploads/miami-50-50.webp": "/recettes/flavourpower-frais-miami/",
  "uploads/maverick-10ml.webp": "/recettes/flavourpower-frais-maverick/?ml=10",
  "uploads/maverick-50-50-50ml.webp": "/recettes/flavourpower-frais-maverick/?ml=50",
  "uploads/the-wedge.webp": "/recettes/flavourpower-frais-the-wedge/",
  "uploads/coba-50-50.webp": "/recettes/flavourpower-frais-coba/",
  "uploads/kilwa-50-50.webp": "/recettes/flavourpower-fruites-kilwa/?ml=10",
  "uploads/kilwa-50-50-50ml.webp": "/recettes/flavourpower-fruites-kilwa/?ml=50",
  "uploads/smoothie-50-50.webp": "/recettes/flavourpower-fruites-smoothie/",
  "uploads/peche-abricot.webp": "/recettes/flavourpower-fruites-peche-abricot/?ml=10",
  "uploads/peche-abricot-50-50-50ml.webp": "/recettes/flavourpower-fruites-peche-abricot/?ml=50",
  "uploads/fruits-rouges.webp": "/recettes/flavourpower-fruites-fruits-rouges/?ml=10",
  "uploads/fruits-rouges-50-50-50ml.webp": "/recettes/flavourpower-fruites-fruits-rouges/?ml=50",
  "uploads/bells-beach.webp": "/recettes/flavourpower-fruites-bells-beach/",
  "uploads/melon-galia-50-50.webp": "/recettes/flavourpower-fruites-melon-galia/",
  "uploads/cerise.webp": "/recettes/flavourpower-fruites-cerise/",
  "uploads/fraise.webp": "/recettes/flavourpower-fruites-fraise/",
  "uploads/fraise-basilic-50-50.webp": "/recettes/flavourpower-fruites-fraise-basilic/?ml=10",
  "uploads/fraise-basilic-50-50-50ml.webp": "/recettes/flavourpower-fruites-fraise-basilic/?ml=50",
  "uploads/framboise.webp": "/recettes/flavourpower-fruites-framboise/",
  "uploads/mure.webp": "/recettes/flavourpower-fruites-mure/",
  "uploads/myrtille.webp": "/recettes/flavourpower-fruites-myrtille/",
  "uploads/citron-vert.webp": "/recettes/flavourpower-fruites-citron-vert/",
  "uploads/pomme.webp": "/recettes/flavourpower-fruites-pomme/",
  "uploads/pamplemousse-50-50.webp": "/recettes/flavourpower-fruites-pamplemousse/",
  "uploads/poire-williams.webp": "/recettes/flavourpower-fruites-poire-williams/",
  "uploads/violette.webp": "/recettes/flavourpower-fruites-violette/",
  "uploads/cafe-moka.webp": "/recettes/flavourpower-gourmands-cafe-moka/",
  "uploads/bb-gum.webp": "/recettes/flavourpower-gourmands-bb-gum/?ml=10",
  "uploads/bb-gum-50ml.webp": "/recettes/flavourpower-gourmands-bb-gum/?ml=50",
  "uploads/caramel.webp": "/recettes/flavourpower-gourmands-caramel/",
  "uploads/cookie.webp": "/recettes/flavourpower-gourmands-cookie/",
  "uploads/le-gourmand.webp": "/recettes/flavourpower-gourmands-le-gourmand/",
  "uploads/le-petit-biscuit.webp": "/recettes/flavourpower-gourmands-le-petit-biscuit/",
  "uploads/mauresque.webp": "/recettes/flavourpower-ivresse-mauresque/",
  "uploads/mojito.webp": "/recettes/flavourpower-ivresse-mojito/",
  "uploads/pina-colada.webp": "/recettes/flavourpower-ivresse-pina-colada/",
  "uploads/rhum-vanille.webp": "/recettes/flavourpower-ivresse-rhum-vanille/",
  "uploads/anis.webp": "/recettes/flavourpower-ivresse-anis/",
  "uploads/n302-la-creme-vanille-et-son-pop-corn-caramelise-0mg-50ml-maitre-vapotier.webp": "/recettes/maitrevapotier-n-302-la-creme-vanille-et-son-pop-corn-caramelise/",
  "uploads/n407-la-creme-vanille-meringuee-0mg-50ml-maitre-vapotier.webp": "/recettes/maitrevapotier-n-407-la-creme-vanille-meringuee/",
  "uploads/n407-la-violette-cassis-0mg-50ml-maitre-vapotier.webp": "/recettes/maitrevapotier-n-407-la-violette-cassis/",
  "uploads/n601-mangue-ananas-citron-vert-0mg-50ml-maitre-vapotier.webp": "/recettes/maitrevapotier-n-601-mangue-ananas-citron-vert/",
  "uploads/n604-le-fruit-du-dragon-0mg-50ml-maitre-vapotier.webp": "/recettes/maitrevapotier-n-604-le-fruit-du-dragon/",
  "uploads/n605-la-fraise-et-sa-framboise-0mg-50ml-maitre-vapotier.webp": "/recettes/maitrevapotier-n-605-la-fraise-et-sa-framboise/",
  "uploads/n608-le-citron-et-sa-mandarine-0mg-50ml-maitre-vapotier.webp": "/recettes/maitrevapotier-n-608-le-citron-et-sa-mandarine/",
  "uploads/n609-les-fruits-bleus-0mg-50ml-maitre-vapotier.webp": "/recettes/maitrevapotier-n-609-les-fruits-bleus/",
  "uploads/n615-les-fruits-des-bois-0mg-50ml-maitre-vapotier.webp": "/recettes/maitrevapotier-n-615-les-fruits-des-bois/",
  "uploads/n616-la-mangue-jaune-0mg-50ml-maitre-vapotier.webp": "/recettes/maitrevapotier-n-616-la-mangue-jaune/",
  "uploads/n618-fruit-du-dragon-jaune-0mg-50ml-maitre-vapotier.webp": "/recettes/maitrevapotier-n-618-fruit-du-dragon-jaune/",
  "uploads/n620-la-framboise-et-ses-fruits-rouges-0mg-50ml-maitre-vapotier.webp": "/recettes/maitrevapotier-n-620-la-framboise-et-ses-fruits-rouges/",
  "uploads/n622-la-pasteque-et-son-kiwi-0mg-50ml-maitre-vapotier.webp": "/recettes/maitrevapotier-n-622-la-pasteque-et-son-kiwi/",
  "uploads/black-dragon-ice-blackcurrant-dragon-fruit-ice-0mg-50ml-monster-by-tornadoliq.webp": "/recettes/tornadoliq-black-dragon-ice/",
  "uploads/blueberry-ice-0mg-50ml-monster-by-tornadoliq.webp": "/recettes/tornadoliq-blueberry-ice/",
  "uploads/cherry-ice-0mg-50ml-monster-by-tornadoliq.webp": "/recettes/tornadoliq-cherry-ice/",
  "uploads/dragon-fruit-blueberry-ice-0mg-50ml-monster-by-tornadoliq.webp": "/recettes/tornadoliq-dragon-fruit-blueberry-ice/",
  "uploads/peach-berry-0mg-50ml-monster-by-tornadoliq.webp": "/recettes/tornadoliq-peach-berry/",
  "uploads/peach-ice-0mg-50ml-monster-by-tornadoliq.webp": "/recettes/tornadoliq-peach-ice/",
  "uploads/peach-mango-pineapple-0mg-50ml-monster-by-tornadoliq.webp": "/recettes/tornadoliq-peach-mango-pineapple/",
  "uploads/raspberry-watermelon-ice-0mg-50ml-monster-by-tornadoliq.webp": "/recettes/tornadoliq-raspberry-watermelon-ice/",
  "uploads/catvengers-captain-cat.webp": "/recettes/catvengers-captain-cat/",
  "uploads/catvengers-hulky-cat.webp": "/recettes/catvengers-hulky-cat/",
  "uploads/catvengers-iron-cat.webp": "/recettes/catvengers-iron-cat/",
  "uploads/catvengers-spider-cat.webp": "/recettes/catvengers-spider-cat/",
  "uploads/catvengers-trony-cat.webp": "/recettes/catvengers-trony-cat/",
  "uploads/eliquide-tressa-50ml.webp": "/recettes/alkimiya-tressa/",
  "uploads/eliquide-ivory-50ml.webp": "/recettes/alkimiya-ivory/",
  "uploads/eliquide-mirage-50ml-al-kimiya.webp": "/recettes/alkimiya-mirage/",
  "uploads/eliquide-greedy-50ml-al-kimiya.webp": "/recettes/alkimiya-greedy/",
  "uploads/e-liquide-hood-fantasia-al-kimiya-50ml.webp": "/recettes/alkimiya-hood/",
  "uploads/eliquide-beast-fantasia-50ml.webp": "/recettes/alkimiya-beast/",
  "uploads/cactus-cassis-mure-200ml.webp": "/recettes/biggybear-biggy-bear-cactus-cassis-mure/",
  "uploads/cassis-framboise-bleue-200ml.webp": "/recettes/biggybear-biggy-bear-cassis-framboise-bleue/",
  "uploads/cassis-mure-200ml.webp": "/recettes/biggybear-biggy-bear-cassis-mure/",
  "uploads/cerise-framboise-frais-200ml.webp": "/recettes/biggybear-biggy-bear-cerise-framboise-frais/",
  "uploads/fruits-rouges-givre-200ml.webp": "/recettes/biggybear-biggy-bear-fruits-rouges-givre/",
  "uploads/grenade-fraise-kiwi-200ml.webp": "/recettes/biggybear-biggy-bear-grenade-fraise-kiwi/",
  "uploads/grenadine-framboise-fraise-200ml.webp": "/recettes/biggybear-biggy-bear-grenadine-framboise-fraise/",
  "uploads/limonade-citron-vert-myrtilles-sauvages-200ml.webp": "/recettes/biggybear-biggy-bear-limonade-citron-vert-myrtilles-sauvages/",
  "uploads/limonade-fruits-rouges-200ml.jpg": "/recettes/biggybear-biggy-bear-limonade-fruits-rouges/",
  "uploads/melon-fruit-du-dragon-200ml.webp": "/recettes/biggybear-biggy-bear-melon-fruit-du-dragon/",
  "uploads/pitaya-fraise-pasteque-200ml.webp": "/recettes/biggybear-biggy-bear-pitaya-fraise-pasteque/",
  "uploads/pomme-cerise-bubble-gum-200ml.webp": "/recettes/biggybear-biggy-bear-pomme-cerise-bubble-gum/",
  "uploads/sorbet-fraise-fruit-du-dragon-200ml.webp": "/recettes/biggybear-biggy-bear-sorbet-fraise-fruit-du-dragon/",
  "uploads/framboisebleuefruitdudragonvapecity.jpg": "/recettes/vapecity-framboise-bleue-fruit-du-dragon/",
  "uploads/framboisecassismurevapecity.jpg": "/recettes/vapecity-framboise-cassis-mure/",
  "uploads/framboiseviolettevapecity.jpg": "/recettes/vapecity-framboise-violette/",
  "uploads/grenadekiwivapecity.jpg": "/recettes/vapecity-grenade-kiwi/",
  "uploads/manguepassionvapecity.jpg": "/recettes/vapecity-mangue-passion/",
  "uploads/myrtillegrenadeframboisebleuevapecity.jpg": "/recettes/vapecity-myrtille-grenade-framboise-bleue/",
  "uploads/pastequefraisevapecity.jpg": "/recettes/vapecity-pasteque-fraise/",
  "uploads/pastequefruitrougekiwivapecity.jpg": "/recettes/vapecity-pasteque-fruits-rouges-kiwi/",
  "uploads/pecheblanchecerisevapecity.jpg": "/recettes/vapecity-peche-blanche-cerise/",
  "uploads/lecrush.jpg": "/recettes/perfectmatch-le-crush/",
  "uploads/leflame.jpg": "/recettes/perfectmatch-le-flame/",
  "uploads/ledate.jpg": "/recettes/perfectmatch-le-date/",
  "uploads/leflirt.jpg": "/recettes/perfectmatch-le-flirt/",
  "uploads/lesuperlike.jpg": "/recettes/perfectmatch-le-super-like/",
  "uploads/leswipe.jpg": "/recettes/perfectmatch-le-swipe/",
  "uploads/caressedesiles.jpg": "/recettes/petitnuage-caresse-des-iles/",
  "uploads/cherrycherie.jpg": "/recettes/petitnuage-cherry-cherie/",
  "uploads/coupdecoeur.jpg": "/recettes/petitnuage-coup-de-coeur/",
  "uploads/coupdefoudre.jpg": "/recettes/petitnuage-coup-de-foudre/",
  "uploads/eautropicale.jpg": "/recettes/petitnuage-eau-tropicale/",
  "uploads/etoilesfilantes.jpg": "/recettes/petitnuage-etoiles-filantes/",
  "uploads/floconvanille.jpg": "/recettes/petitnuage-flocon-vanille/",
  "uploads/fullmoonparty.jpg": "/recettes/petitnuage-full-moon-party/",
  "uploads/goyavefrappee.jpg": "/recettes/petitnuage-goyave-frappee/",
  "uploads/grenadepilee.jpg": "/recettes/petitnuage-grenade-pilee/",
  "uploads/myrtillepolaire.jpg": "/recettes/petitnuage-myrtille-polaire/",
  "uploads/parisbali.jpg": "/recettes/petitnuage-paris-bali/",
  "uploads/pechemignon.jpg": "/recettes/petitnuage-peche-mignon/",
  "uploads/revebleu.jpg": "/recettes/petitnuage-reve-bleu/",
  "uploads/sironadedragon.jpg": "/recettes/petitnuage-sironade-dragon/",
  "uploads/sironadeviolette.jpg": "/recettes/petitnuage-sironade-violette/",
  "uploads/exotik.jpg": "/recettes/powerjuice-exotik/",
  "uploads/gorilla.jpg": "/recettes/powerjuice-gorilla/",
  "uploads/grizzly.jpg": "/recettes/powerjuice-grizzly/",
  "uploads/original.jpg": "/recettes/powerjuice-original/",
  "uploads/purple.jpg": "/recettes/powerjuice-purple/",
  "uploads/rio.jpg": "/recettes/powerjuice-rio/",
  "uploads/boss-lady.webp": "/recettes/sixvape-boss-lady/",
  "uploads/cash-flow.webp": "/recettes/sixvape-cash-flow/",
  "uploads/miami-blue.webp": "/recettes/sixvape-miami-blue/",
  "uploads/love-rider.webp": "/recettes/sixvape-love-rider/",
  "uploads/rich-daddy.webp": "/recettes/sixvape-rich-daddy/",
  "uploads/tropical-sky.webp": "/recettes/sixvape-tropical-sky/",
  "uploads/bloody-shigeri-fighter-fuel.webp": "/recettes/fighterfuel-bloody-shigeri/",
  "uploads/freed-fighter-fuel.webp": "/recettes/fighterfuel-freed/",
  "uploads/hogano-fighter-fuel.webp": "/recettes/fighterfuel-hogano/",
  "uploads/kansetsu-fighter-fuel.webp": "/recettes/fighterfuel-kansetsu/",
  "uploads/katana-fighter-fuel-x-enfer.webp": "/recettes/fighterfuel-katana-x-enfer/",
  "uploads/kobura-fighter-fuel.webp": "/recettes/fighterfuel-kobura/",
  "uploads/kuroko-fighter-fuel.webp": "/recettes/fighterfuel-kuroko/",
  "uploads/lady-shigeri-fighter-fuel.webp": "/recettes/fighterfuel-lady-shigeri/",
  "uploads/mawashi-fighter-fuel.webp": "/recettes/fighterfuel-mawashi/",
  "uploads/minasawa-fighter-fuel.webp": "/recettes/fighterfuel-minasawa/",
  "uploads/nagashi-fighter-fuel.webp": "/recettes/fighterfuel-nagashi/",
  "uploads/paloma-fighter-fuel-x-enfer-100ml.webp": "/recettes/fighterfuel-paloma-x-enfer/",
  "uploads/seiryuto-fighter-fuel.webp": "/recettes/fighterfuel-seiryuto/",
  "uploads/shaken-fighter-fuel.webp": "/recettes/fighterfuel-shaken/",
  "uploads/shigeri-fighter-fuel.webp": "/recettes/fighterfuel-shigeri/",
  "uploads/uraken-fighter-fuel.webp": "/recettes/fighterfuel-uraken/",
  "uploads/yuko-fighter-fuel-x-enfer.webp": "/recettes/fighterfuel-yuko-x-enfer/",
  "uploads/cherrypeps.webp": "/recettes/peps-cherry-pep-s/",
  "uploads/holypeps.webp": "/recettes/peps-holy-pep-s/",
  "uploads/vanillapeps.webp": "/recettes/peps-vanilla-pep-s/",
  "uploads/wikipeps.webp": "/recettes/peps-wiki-pep-s/",
  "uploads/bluecoonfu.jpg": "/recettes/vapeoflegend-blue-coonfu/",
  "uploads/bluecrystal.jpg": "/recettes/vapeoflegend-blue-crystal/",
  "uploads/crazyberry.jpg": "/recettes/vapeoflegend-crazy-berry/",
  "uploads/limofrost.jpg": "/recettes/vapeoflegend-limo-frost/",
  "uploads/melonknight.jpg": "/recettes/vapeoflegend-melon-knight/",
  "uploads/sweetdragon.jpg": "/recettes/vapeoflegend-sweet-dragon/",
  "uploads/mysticcherry.jpg": "/recettes/vapeoflegend-mystic-cherry/",
  "uploads/redfury.jpg": "/recettes/vapeoflegend-red-fury/",
  "uploads/tropicalwave.jpg": "/recettes/vapeoflegend-tropical-wave/",
  "uploads/lushoasis.webp": "/recettes/prestige-lush-oasis/",
  "uploads/cactus-kiwi-prestige-fruits-50-ml.webp": "/recettes/prestige-cactus-kiwi/",
  "uploads/eliquide-groseille-cassis-framboise-50-ml-prestige.webp": "/recettes/prestige-groseille-cassis-framboise/",
  "uploads/fraise-blanche-peche-violette-50-ml.webp": "/recettes/prestige-fraise-blanche-peche-violette/",
  "uploads/fraise-mure-0mg-50ml-prestige-fruits.webp": "/recettes/prestige-fraise-mure/",
  "uploads/fruit-du-dragon-pasteque-citron-vert-0mg-50ml-prestige-fruits.webp": "/recettes/prestige-fruit-du-dragon-pasteque-citron-vert/",
  "uploads/mangoustan-litchi-kiwi-50ml.webp": "/recettes/prestige-mangoustan-litchi-kiwi/",
  "uploads/e-liquide-freeze-grenade-50ml-freeze-liquideo.webp": "/recettes/liquideo-freeze-grenade/",
  "uploads/eliquide-holyqueen-bonbon-arlequin50ml.webp": "/recettes/liquideo-holy-queen/",
  "uploads/e-liquide-sunrise-orange-fraise-50ml-freeze-liquideo.webp": "/recettes/liquideo-freeze-sunrise/",
  "uploads/freeze-fruit-dragon-50-ml.webp": "/recettes/liquideo-freeze-fruit-dragon/",
  "uploads/freeze-fruit-dragon-serpent-50ml-liquideo.webp": "/recettes/liquideo-freeze-fruit-dragon-serpent/",
  "uploads/freeze-fruit-du-serpent-50ml-liquideo.webp": "/recettes/liquideo-freeze-fruit-du-serpent/",
  "uploads/fruittles-bonbon-skittles50ml-liquideo-tentation.webp": "/recettes/liquideo-fruittles/",
  "uploads/mistyk-fuit-dragon-granite-50ml.webp": "/recettes/liquideo-mistyk/",
  "uploads/ananas-peche-coco-mexican-cartel-50ml100ml.webp": "/recettes/mexicancartel-ananas-peche-coco/",
  "uploads/limonade-mangue-passion-mexican-cartel.webp": "/recettes/mexicancartel-limonade-mangue-passion/",
  "uploads/cactus-citron-corossol-mexican-cartel.webp": "/recettes/mexicancartel-cactus-citron-corossol/",
  "uploads/fruits-rouges-cassis-framboises-mexican-cartel.webp": "/recettes/mexicancartel-fruits-rouges-cassis-framboise/",
  "uploads/ananas-fraise-peche-mexican-cartel.webp": "/recettes/mexicancartel-ananas-fraise-peche/",
  "uploads/mangue-pasteque-fraise-mexican-cartel.webp": "/recettes/mexicancartel-mangue-pasteque-fraise/",
  "uploads/cassis-framboise-cactus-mexican-cartel.webp": "/recettes/mexicancartel-cassis-framboise-cactus/",
  "uploads/limonade-citron-vert-cactus-mexican-cartel.webp": "/recettes/mexicancartel-limonade-citron-vert-cactus/",
  "uploads/pasteque-fraise-kiwi-mexican-cartel.webp": "/recettes/mexicancartel-pasteque-fraise-kiwi/",
  "uploads/limonade-cerise-fruit-du-dragon-mexican-cartel-50ml100ml.webp": "/recettes/mexicancartel-limonade-cerise-fruit-du-dragon/",
  "uploads/angel-shojo.webp": "/recettes/shojo-angel-shojo/",
  "uploads/aoi-shojo.webp": "/recettes/shojo-aoi-shojo/",
  "uploads/hana-shojo.webp": "/recettes/shojo-hana-shojo/",
  "uploads/lina-shojo.webp": "/recettes/shojo-lina-shojo/",
  "uploads/yume-shojo.webp": "/recettes/shojo-yume-shojo/",
  "uploads/cebueno-50ml.webp": "/recettes/cebueno-el-mordjvape/",
  "uploads/dubaichocovape-50ml.webp": "/recettes/cebueno-dubai-choco-vape/",
  "uploads/dubaichocovapewhite-50ml.webp": "/recettes/cebueno-dubai-choco-vape-white/",
  "uploads/rocher-50ml.webp": "/recettes/cebueno-rocher/",
  "uploads/vapoff-50ml.webp": "/recettes/cebueno-vapoff/",
  "uploads/vape-jenny-cebueno-50ml.webp": "/recettes/cebueno-vap-jenny-cookie-dough/",
  "uploads/the-white-oil-100ml.webp": "/recettes/fruityfuel-the-white-oil/",
  "uploads/the-wooky-oil-100ml.webp": "/recettes/fruityfuel-the-wooky-oil/",
  "uploads/the-diabolo-oil100ml.webp": "/recettes/fruityfuel-the-diabolo-oil/",
  "uploads/the-red-oil-100ml.webp": "/recettes/fruityfuel-the-red-oil/",
  "uploads/ile-flottante-50ml-la-fabrique-francaise.webp": "/recettes/lafabriquefrancaise-ile-flottante/",
  "uploads/le-mille-feuille-50ml-la-fabrique-francaise.webp": "/recettes/lafabriquefrancaise-mille-feuille/",
  "uploads/le-saint-honore-eliquide-la-fabrique-francaise-50ml.webp": "/recettes/lafabriquefrancaise-saint-honore/",
  "uploads/l-opera-50ml-la-fabrique-francaise.webp": "/recettes/lafabriquefrancaise-opera/",
  "uploads/tiramisu-50ml-la-fabrique-francaise.webp": "/recettes/lafabriquefrancaise-tiramisu/",
  "uploads/akaimi%2050ml.webp": "/recettes/kungfruits-akaimi/?ml=50",
  "uploads/e-liquide-akaimi-kung-fruits-100-ml.webp": "/recettes/kungfruits-akaimi/?ml=100",
  "uploads/e-liquide-aroe-kung-fruits-100-ml.webp": "/recettes/kungfruits-aroe/",
  "uploads/burumi-kung-fruits-50-ml.webp": "/recettes/kungfruits-burumi/",
  "uploads/e-liquide-ishigo-kung-fruits-50-ml.webp": "/recettes/kungfruits-ishigo/?ml=50",
  "uploads/ishigo%20100ml.webp": "/recettes/kungfruits-ishigo/?ml=100",
  "uploads/kashy%20100ml.webp": "/recettes/kungfruits-kashi/",
  "uploads/e-liquide-kuberi-kung-fruits-50-ml.webp": "/recettes/kungfruits-kuberi/?ml=50",
  "uploads/e-liquide-kuberi-kung-fruits-100-ml.webp": "/recettes/kungfruits-kuberi/?ml=100",
  "uploads/e-liquide-mango-kung-fruits-100-ml.webp": "/recettes/kungfruits-mango/",
  "uploads/pitaya%20100ml.webp": "/recettes/kungfruits-pitaya/",
  "uploads/e-liquide-reishi-kung-fruits-100-ml.webp": "/recettes/kungfruits-reishi/",
  "uploads/sakuran%2050ml.webp": "/recettes/kungfruits-sakuran/?ml=50",
  "uploads/e-liquide-sakuran-kung-fruits-100-ml.webp": "/recettes/kungfruits-sakuran/?ml=100",
  "uploads/suika%20100ml.webp": "/recettes/kungfruits-suika/",
  "uploads/e-liquide-acid-bloom-neon-labs-100-ml.webp": "/recettes/neonlabs-acid-bloom/",
  "uploads/crystal-tropic-neon-labs-100-ml.webp": "/recettes/neonlabs-crystal-tropic/",
  "uploads/plasma%20rush100.webp": "/recettes/neonlabs-plasma-rush/"
};
  const key = 'stoom:retour-liquide';
  function url(item) {
    return Object.hasOwn(paths, item.image) ? paths[item.image] : '';
  }
  function attributes(item) {
    const href = url(item);
    if (!href) return '';
    const label = String(item.nom + ' · ' + item.format).replace(/[&"<>]/g, c =>
      ({'&':'&amp;', '"':'&quot;', '<':'&lt;', '>':'&gt;'}[c]));
    return 'href="' + href + '" target="_blank" rel="noopener" aria-label="Voir la fiche ' + label + ' (nouvel onglet)"';
  }
  window.STOOMRecettes = { attributes, url };

  const field = id => document.getElementById(id);
  const fields = ['filterSelect', 'sortSelect', 'liquid-search', 'liquid-sort'];
  // Seule la gamme conserve les références de ses onglets. La fiche reste sans opener.
  const tabs = new Set();
  let channel;
  function watchReturns() {
    if (channel || !tabs.size || !window.BroadcastChannel) return;
    channel = new BroadcastChannel('stoom:gamme:' + location.pathname);
    channel.onmessage = ({ data }) => {
      if (typeof data !== 'string') return;
      for (const tab of tabs) {
        if (tab.closed) tabs.delete(tab);
        else tab.postMessage({ stoomReturn: data }, location.origin);
      }
    };
  }
  window.addEventListener('pagehide', () => {
    channel?.close();
    channel = null;
  });
  window.addEventListener('pageshow', watchReturns);
  function openRecipe(link, event) {
    if (!window.BroadcastChannel || link.origin !== location.origin) return;
    // Laisser le lien natif fonctionner si le navigateur bloque l'ouverture par script.
    const tab = window.open('about:blank', '_blank');
    if (!tab) return;
    try {
      tab.opener = null;
      for (const other of tabs) if (other.closed) tabs.delete(other);
      tabs.add(tab);
      watchReturns();
      tab.location.replace(link.href);
      event.preventDefault();
    } catch {
      tabs.delete(tab);
      tab.close();
    }
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="/recettes/"],a[href^="/equipements/"]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (link.target === '_blank') {
      if (link.matches('#productGrid .product-card, #materialGrid .material-card')) openRecipe(link, event);
      return;
    }
    const values = {};
    for (const id of fields) if (field(id)) values[id] = field(id).value;
    try {
      sessionStorage.setItem(key, JSON.stringify({
        page: location.pathname, target: link.getAttribute('href'), values,
        y: window.scrollY, time: Date.now()
      }));
    } catch {}
  });

  window.addEventListener('pageshow', event => {
    let saved;
    try { saved = JSON.parse(sessionStorage.getItem(key)); } catch {}
    if (!saved || saved.page !== location.pathname || Date.now() - saved.time > 3600000) return;
    const back = event.persisted || performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
    if (!back && !document.referrer.startsWith(location.origin + '/recettes/')) return;
    try { sessionStorage.removeItem(key); } catch {}
    if (event.persisted) return;
    const grid = field('productGrid') || field('liquid-product-grid');
    if (!grid) return;
    for (const id of fields) {
      const control = field(id), value = saved.values?.[id];
      if (!control || typeof value !== 'string') continue;
      if (control.options && !Array.from(control.options).some(o => o.value === value)) continue;
      control.value = value;
    }
    const observer = new MutationObserver(restore);
    function restore() {
      const link = Array.from(grid.querySelectorAll('a[href]')).find(el => el.getAttribute('href') === saved.target);
      if (!link) return;
      observer.disconnect();
      requestAnimationFrame(() => {
        if (!link.isConnected) return;
        link.focus({preventScroll:true});
        window.scrollTo({top:saved.y,behavior:'instant'});
        const r = link.getBoundingClientRect();
        if (r.bottom < 95 || r.top > innerHeight) link.scrollIntoView({block:'center'});
      });
    }
    observer.observe(grid, {childList:true});
    setTimeout(() => observer.disconnect(), 8000);
    if (field('liquid-search')) field('liquid-search').dispatchEvent(new Event('input'));
    else field('sortSelect')?.dispatchEvent(new Event('change'));
    restore();
  });
})();
