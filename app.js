(function(){
"use strict";
var PHONE = "255740131394";
var SIZE_ORDER = ["0-3m","3-6m","6-12m","12-18m","18-24m","2-3y","3-4y","4-5y","5-6y","7-8y","9-10y","11-12y","13-14y"];
var AGES = [
  { key:"b02", label:"0 – 2 y", sizes:["0-3m","3-6m","6-12m","12-18m","18-24m"] },
  { key:"b25", label:"2 – 5 y", sizes:["2-3y","3-4y","4-5y"] },
  { key:"b58", label:"5 – 8 y", sizes:["5-6y","7-8y"] },
  { key:"b8p", label:"8 y +",   sizes:["9-10y","11-12y","13-14y"] }
];
var ITEMS = [], basket = [], filt = { g:"", size:"", cat:"", q:"", age:"" };

var $ = function(s){ return document.querySelector(s); };
var esc = function(s){ return String(s==null?"":s).replace(/[&<>"']/g, function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
var no3 = function(n){ return "#" + String(n==null?0:n).padStart(3,"0"); };
var money = function(n){ return Number(n||0).toLocaleString("en-US"); };
var wa = function(text){ return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(text); };
var title = function(i){ return (i.desc && i.desc.length > 2) ? i.desc : i.cat; };

function load(){ try{ var r = localStorage.getItem("paf_basket"); return r ? JSON.parse(r) : []; }catch(e){ return []; } }
function save(){ try{ localStorage.setItem("paf_basket", JSON.stringify(basket)); }catch(e){} }

function toast(msg){
  var t = $("#toast"); t.textContent = msg; t.classList.add("on");
  clearTimeout(window._tt); window._tt = setTimeout(function(){ t.classList.remove("on"); }, 1900);
}

/* ---------- cards ---------- */
function cardHTML(i){
  var inB = basket.indexOf(i.id) > -1;
  return '<button class="it" data-id="' + i.id + '">'
    + '<span class="im"><img loading="lazy" src="img/p/' + i.id + '.webp" alt="' + esc(title(i)) + '" width="210" height="210">'
    + '<span class="ref">' + no3(i.no) + '</span>'
    + (inB ? '<span class="chk">IN YOUR ORDER</span>' : '')
    + '</span>'
    + '<span class="nm">' + esc(title(i)) + '</span>'
    + '<span class="sz">' + esc(i.size) + ' · ' + esc(i.cat) + '</span>'
    + '<span class="pr">' + money(i.price) + ' <span>TSh</span></span>'
    + '</button>';
}

function visible(){
  var q = filt.q.replace(/[^0-9a-z]/gi,"").toLowerCase();
  return ITEMS.filter(function(i){
    if (filt.g && i.g !== filt.g && i.g !== "Unisex") return false;
    if (filt.size && i.size !== filt.size) return false;
    if (filt.age){
      var def = AGES.filter(function(a){ return a.key === filt.age; })[0];
      if (def && def.sizes.indexOf(i.size) === -1) return false;
    }
    if (filt.cat && i.cat !== filt.cat) return false;
    if (q){
      var hay = (no3(i.no) + " " + i.desc + " " + i.cat + " " + i.size).replace(/[^0-9a-z]/gi,"").toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  });
}

function paintPick(){
  var gb = document.querySelectorAll("#gSel [data-pg]");
  Array.prototype.forEach.call(gb, function(b){ b.setAttribute("aria-pressed", b.dataset.pg === filt.g ? "true" : "false"); });
  var ab = document.querySelectorAll("#aSel [data-pa]");
  Array.prototype.forEach.call(ab, function(b){ b.setAttribute("aria-pressed", b.dataset.pa === filt.age ? "true" : "false"); });
  var n = visible().length;
  var who = filt.g === "Girl" ? " for girls" : filt.g === "Boy" ? " for boys" : "";
  var def = AGES.filter(function(a){ return a.key === filt.age; })[0];
  $("#pickCount").textContent = n + " piece" + (n===1?"":"s") + who + (def ? " · " + def.label : "");
}
function render(){
  var list = visible();
  $("#count").textContent = list.length ? list.length + " pieces" : "";
  $("#grid").innerHTML = list.length
    ? list.map(cardHTML).join("")
    : '<div class="empty"><b>Nothing in this size yet</b>New pieces arrive every week — message us and we will look out for it.</div>';
}

function slides(){
  var box = $("#heroSlides"); if (!box) return;
  var imgs = box.querySelectorAll("img");
  var dots = $("#heroDots");
  dots.innerHTML = Array.prototype.map.call(imgs, function(){ return "<i></i>"; }).join("");
  var ds = dots.querySelectorAll("i"); ds[0].classList.add("on");
  var k = 0;
  setInterval(function(){
    var prev = k;
    k = (k + 1) % imgs.length;
    imgs[prev].classList.remove("on"); imgs[prev].classList.add("prev");
    imgs[k].classList.add("on");
    ds[prev].classList.remove("on"); ds[k].classList.add("on");
    setTimeout(function(){ imgs[prev].classList.remove("prev"); }, 950);
  }, 4200);
}

/* ---------- detail ---------- */
function openItem(id){
  var i = ITEMS.filter(function(x){ return x.id === id; })[0];
  if (!i) return;
  var inB = basket.indexOf(id) > -1;
  $("#sheet").innerHTML = '<div class="panel" role="dialog" aria-label="' + no3(i.no) + '">'
    + '<button class="x" data-close aria-label="Close">×</button>'
    + '<img class="big" src="img/p/' + i.id + '.webp" alt="' + esc(title(i)) + '" width="440" height="440">'
    + '<div class="pbody">'
    + '<div class="pref">' + no3(i.no) + '</div>'
    + '<h3 class="pnm">' + esc(title(i)) + '</h3>'
    + '<div class="ppr">' + money(i.price) + ' <span>TSh</span></div>'
    + '<dl class="pmeta">'
    + '<div><dt>Size</dt><dd>' + esc(i.size) + '</dd></div>'
    + '<div><dt>Type</dt><dd>' + esc(i.cat) + '</dd></div>'
    + '<div><dt>For</dt><dd>' + esc(i.g) + '</dd></div>'
    + '<div><dt>Stock</dt><dd>One piece only</dd></div>'
    + '</dl>'
    + '<button class="btn ' + (inB ? 'rm' : 'add') + '" data-tog="' + i.id + '">'
    + (inB ? 'Remove from my order' : 'Add to my order') + '</button>'
    + '<a class="btn wa" href="' + wa("Hi Pure Angel Finds! I would like to order " + no3(i.no) + " — " + title(i) + " — " + i.size + " — " + money(i.price) + " TSh. Is it still available?") + '" target="_blank" rel="noopener">'
    + '<svg viewBox="0 0 48 48"><path fill="currentColor" d="M24 4C13 4 4 13 4 24c0 3.5.9 6.8 2.6 9.8L4 44l10.5-2.5c2.9 1.6 6.1 2.5 9.5 2.5 11 0 20-9 20-20S35 4 24 4zm11.5 25.6c-.5 1.4-2.8 2.7-3.9 2.8-1 .1-2.3.2-3.7-.2-.8-.3-1.9-.6-3.3-1.2-5.8-2.5-9.6-8.3-9.9-8.7-.3-.4-2.4-3.2-2.4-6.1s1.5-4.3 2-4.9c.5-.6 1.1-.7 1.5-.7h1.1c.3 0 .8-.1 1.3 1 .5 1.2 1.7 4.1 1.8 4.4.1.3.2.6 0 1-.2.4-.3.6-.6.9l-.9 1c-.3.3-.6.6-.3 1.2.3.6 1.5 2.5 3.2 4 2.2 1.9 4 2.5 4.6 2.8.6.3.9.2 1.2-.1.3-.4 1.4-1.7 1.8-2.2.4-.6.8-.5 1.3-.3.5.2 3.4 1.6 3.9 1.9.6.3 1 .4 1.1.7.2.2.2 1.3-.3 2.7z"/></svg>'
    + 'Order on WhatsApp</a>'
    + '<p class="note">We confirm on WhatsApp that the piece is still available.</p>'
    + '</div></div>';
  $("#sheet").hidden = false;
  document.body.style.overflow = "hidden";
}
function closeSheet(){ $("#sheet").hidden = true; $("#sheet").innerHTML = ""; document.body.style.overflow = ""; }

/* ---------- basket ---------- */
function toggle(id){
  var k = basket.indexOf(id);
  if (k > -1){ basket.splice(k,1); toast("Removed from your order"); }
  else { basket.push(id); toast("Added to your order"); }
  save(); paintBasket(); render();
}
function paintBasket(){
  basket = basket.filter(function(id){ return ITEMS.some(function(i){ return i.id === id; }); });
  var chosen = ITEMS.filter(function(i){ return basket.indexOf(i.id) > -1; });
  var total = chosen.reduce(function(a,i){ return a + (i.price||0); }, 0);
  $("#bask").classList.toggle("on", chosen.length > 0);
  $("#bCount").textContent = chosen.length + " piece" + (chosen.length>1?"s":"");
  $("#bTotal").textContent = money(total) + " TSh";
}
function sendBasket(){
  var chosen = ITEMS.filter(function(i){ return basket.indexOf(i.id) > -1; });
  if (!chosen.length) return;
  var total = chosen.reduce(function(a,i){ return a + (i.price||0); }, 0);
  var lines = chosen.map(function(i){
    return no3(i.no) + " — " + title(i) + " — " + i.size + " — " + money(i.price) + " TSh";
  }).join("\n");
  window.open(wa("Hi Pure Angel Finds! I would like to order:\n" + lines
    + "\n\nTotal: " + money(total) + " TSh\nAre they still available?"), "_blank", "noopener");
}

/* ---------- join ---------- */
function kidRow(n){
  return '<div class="kid" data-kid>'
    + '<div class="kh">Child ' + n + '<button type="button" data-delkid aria-label="Remove">×</button></div>'
    + '<label>First name</label><input data-kname placeholder="Amina">'
    + '<div class="two">'
    + '<div><label>Girl or boy</label><select data-kgender><option>Girl</option><option>Boy</option></select></div>'
    + '<div><label>Date of birth</label><input data-kbirth type="date"></div>'
    + '</div></div>';
}
function renumber(){
  var rows = document.querySelectorAll("#kids [data-kid]");
  Array.prototype.forEach.call(rows, function(r,k){
    r.querySelector(".kh").childNodes[0].nodeValue = "Child " + (k+1);
    r.querySelector("[data-delkid]").style.display = rows.length > 1 ? "" : "none";
  });
}
function addKid(){
  if (document.querySelectorAll("#kids [data-kid]").length >= 5){ toast("5 children maximum"); return; }
  $("#kids").insertAdjacentHTML("beforeend", kidRow(document.querySelectorAll("#kids [data-kid]").length + 1));
  renumber();
}
function submitJoin(e){
  e.preventDefault();
  var name = $("#jName").value.trim(), phone = $("#jPhone").value.trim();
  if (!name){ $("#jName").focus(); toast("Please write your name"); return; }
  if (phone.replace(/\D/g,"").length < 9){ $("#jPhone").focus(); toast("Please write your WhatsApp number"); return; }
  var kids = [];
  Array.prototype.forEach.call(document.querySelectorAll("#kids [data-kid]"), function(r){
    var kn = r.querySelector("[data-kname]").value.trim();
    var kg = r.querySelector("[data-kgender]").value;
    var kb = r.querySelector("[data-kbirth]").value;
    if (kn || kb) kids.push("- " + (kn || "(no name)") + ", " + kg + (kb ? ", born " + kb : ""));
  });
  if (!kids.length){ toast("Please add at least one child"); return; }
  window.open(wa("Hi Pure Angel Finds! I want to join and hear about new pieces for my children.\n\n"
    + "Name: " + name + "\nWhatsApp: " + phone + "\n\nMy children:\n" + kids.join("\n")
    + "\n\nPlease tell me when something arrives in their size. Asante!"), "_blank", "noopener");
}

/* ---------- boot ---------- */
function fillSelects(){
  var sizes = SIZE_ORDER.filter(function(s){ return ITEMS.some(function(i){ return i.size === s; }); });
  ITEMS.forEach(function(i){ if (i.size && sizes.indexOf(i.size) === -1) sizes.push(i.size); });
  var cats = []; ITEMS.forEach(function(i){ if (i.cat && cats.indexOf(i.cat) === -1) cats.push(i.cat); });
  cats.sort();
  $("#fSize").insertAdjacentHTML("beforeend", sizes.map(function(s){ return '<option>' + esc(s) + '</option>'; }).join(""));
  $("#fCat").insertAdjacentHTML("beforeend", cats.map(function(c){ return '<option>' + esc(c) + '</option>'; }).join(""));
}

function wire(){
  $("#gSel").addEventListener("click", function(e){
    var b = e.target.closest("[data-pg]"); if (!b) return;
    filt.g = (filt.g === b.dataset.pg) ? "" : b.dataset.pg;
    paintPick(); render();
  });
  $("#aSel").addEventListener("click", function(e){
    var b = e.target.closest("[data-pa]"); if (!b) return;
    filt.age = b.dataset.pa;
    filt.size = ""; $("#fSize").value = "";
    paintPick(); render();
    if (b.dataset.pa !== "" || filt.g) $("#shop").scrollIntoView({behavior:"smooth"});
  });
  $("#fSize").addEventListener("change", function(){ filt.size = this.value; if (this.value) filt.age = ""; paintPick(); render(); });
  $("#fCat").addEventListener("change", function(){ filt.cat = this.value; paintPick(); render(); });
  $("#fQ").addEventListener("input", function(){
    var v = this.value; clearTimeout(window._q);
    window._q = setTimeout(function(){ filt.q = v; render(); }, 200);
  });
  document.addEventListener("click", function(e){
    var c = e.target.closest(".it[data-id]"); if (c) openItem(c.dataset.id);
  });
  $("#sheet").addEventListener("click", function(e){
    if (e.target === this || e.target.closest("[data-close]")) { closeSheet(); return; }
    var t = e.target.closest("[data-tog]");
    if (t){ toggle(t.dataset.tog); openItem(t.dataset.tog); }
  });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape") closeSheet(); });
  $("#bSend").addEventListener("click", sendBasket);
  $("#addKid").addEventListener("click", addKid);
  $("#joinForm").addEventListener("submit", submitJoin);
  $("#kids").addEventListener("click", function(e){
    var d = e.target.closest("[data-delkid]"); if (!d) return;
    d.closest("[data-kid]").remove(); renumber();
  });
  var hello = wa("Hi Pure Angel Finds! I saw your shop online.");
  $("#topWa").href = hello; $("#fWa").href = hello;
  $("#xmasWa").href = wa("Hi Pure Angel Finds! I am looking for Christmas pieces. My child is ... years old.");
}

fetch("data.json?v=" + Date.now()).then(function(r){ return r.json(); }).then(function(d){
  ITEMS = d.items || [];
  basket = load();
  fillSelects(); wire(); addKid();
  paintPick(); render(); paintBasket(); slides();
}).catch(function(){
  $("#grid").innerHTML = '<div class="empty"><b>Could not load the shop</b>Please check your connection and reload the page.</div>';
  wire();
});
})();

/* ---------- snow ---------- */
(function(){
  var c=document.getElementById("snow"); if(!c||matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var x=c.getContext("2d"),W,H,F=[],N=window.innerWidth<700?34:60;
  function size(){W=c.width=innerWidth;H=c.height=innerHeight}
  size(); addEventListener("resize",size);
  for(var i=0;i<N;i++)F.push({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*2.6,s:.35+Math.random()*.9,d:Math.random()*6});
  (function t(){
    x.clearRect(0,0,W,H); x.fillStyle="rgba(255,255,255,.9)";
    F.forEach(function(f){f.y+=f.s;f.d+=.01;f.x+=Math.sin(f.d)*.5;
      if(f.y>H){f.y=-5;f.x=Math.random()*W}
      x.beginPath();x.arc(f.x,f.y,f.r,0,6.3);x.fill();x.strokeStyle="rgba(150,170,200,.55)";x.lineWidth=.8;x.stroke()});
    requestAnimationFrame(t)})();
})();
