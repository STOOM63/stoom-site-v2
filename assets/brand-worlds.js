/* STOOM - active uniquement un decor dont le WebP a ete charge. */
(function(){
  "use strict";
  var main=document.querySelector("main[data-universe]");
  if(!main)return;
  var approved=["powerjuice","tornadoliq","neonlabs","vapecity"];
  var key=main.getAttribute("data-universe");
  if(approved.indexOf(key)===-1)return;
  var imageURL=new URL("uploads/"+key+"-background.webp",document.baseURI).href;
  var image=new Image();
  image.onload=function(){
    if(!image.naturalWidth)return;
    main.style.setProperty("--world-image","url("+JSON.stringify(imageURL)+")");
    main.setAttribute("data-world-art","ready");
  };
  image.onerror=function(){/* L'univers deja publie reste intact en cas de fichier absent. */};
  image.src=imageURL;
})();
