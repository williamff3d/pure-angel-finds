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

/* ---------- language (EN / SW) ---------- */
var LANG = "sw";
try{ LANG = localStorage.getItem("paf_lang") || "sw"; }catch(e){}
var SW = {
"🎆 Happy New Year 2027 — <b>new pieces every week</b> · Delivery all over Tanzania":"🎆 Heri ya Mwaka Mpya 2027 — <b>nguo mpya kila wiki</b> · Tunafikisha Tanzania nzima",
"New pieces every week · Delivery all over Tanzania":"Nguo mpya kila wiki · Tunafikisha Tanzania nzima",
"NEW":"MPYA",
"← Back to the shop":"← Rudi dukani",
"Address or delivery place":"Anwani au mahali pa kupelekewa","Example: Dar es Salaam, Temeke · Mbeya · Arusha":"Mfano: Dar es Salaam, Temeke · Mbeya · Arusha",
"You run a shop, a market stall, a school, a nursery or an association? Pure Angel Finds also sells preloved kidswear in large quantities, sorted by size and by girl or boy.":"Una duka, kibanda sokoni, shule, kituo cha watoto au shirika? Pure Angel Finds pia huuza nguo za watoto za mtumba kwa wingi, zimepangwa kwa saizi na wasichana au wavulana.",
"✅ Sorted, washed, stain-free clothes":"✅ Nguo zimepangwa, zimefuliwa, hazina madoa","📉 Sliding prices: the more pieces, the lower the price":"📉 Bei hushuka: kadiri unavyochukua vipande vingi, ndivyo bei inavyopungua","📦 Minimum 50 pieces":"📦 Kiwango cha chini: vipande 50",
"Starting my own business":"Naanzisha biashara yangu","💡 Ideal to start your own business":"💡 Bora kuanzisha biashara yako mwenyewe","Start your kids clothing business with little money":"Anzisha biashara ya nguo za watoto kwa mtaji mdogo",
"Buy in bulk, resell piece by piece":"Nunua kwa jumla, uza kipande kimoja kimoja","Sell from home, at the market, on WhatsApp or Instagram":"Uza nyumbani, sokoni, WhatsApp au Instagram","Clothes ready to sell: no sorting, no washing":"Nguo tayari kuuzwa: hakuna kupanga wala kufua","Parents always need the next size":"Wazazi daima wanahitaji saizi inayofuata","Tell us your budget and your customers. We help you choose the right sizes.":"Tuambie bajeti yako na wateja wako. Tunakusaidia kuchagua saizi sahihi.",

"Professionals":"Wafanyabiashara","For businesses":"Kwa wafanyabiashara","Professional space":"Eneo la wafanyabiashara",
"You run a shop, a market stall, a school, a nursery or an association? Pure Angel Finds also sells preloved kidswear in large quantities, sorted by size and by girl or boy. Wholesale prices on request.":"Una duka, kibanda sokoni, shule, kituo cha watoto au shirika? Pure Angel Finds pia huuza nguo za watoto za mtumba kwa wingi, zimepangwa kwa saizi na wasichana au wavulana. Bei za jumla kwa ombi.",
"📦 Large quantities, sorted by size":"📦 Kwa wingi, zimepangwa kwa saizi","👧👦 Girls, boys, babies up to 14 years":"👧👦 Wasichana, wavulana, watoto wachanga hadi miaka 14","🚚 Delivery all over Tanzania":"🚚 Tunafikisha Tanzania nzima","💬 Wholesale prices on request on WhatsApp":"💬 Bei za jumla kwa ombi kupitia WhatsApp",
"Type of business":"Aina ya biashara","Shop / boutique":"Duka / boutique","Market stall / reseller":"Kibanda sokoni / muuzaji","School / nursery":"Shule / kituo cha watoto","Association / NGO":"Shirika / NGO","Other":"Nyingine","How many pieces?":"Vipande vingapi?","Ask for wholesale prices":"Omba bei za jumla",
"Your name":"Jina lako","Sizes / girls or boys (optional)":"Saizi / wasichana au wavulana (si lazima)","🎄 Our Christmas picks":"🎄 Chaguo zetu za Krismasi",
"Town or region":"Mji au mkoa","Exact address or landmark":"Anwani kamili au alama ya karibu","Your details":"Taarifa zako","Last name":"Jina la ukoo","Phone number":"Namba ya simu","Minimum order: 3 pieces":"Kiwango cha chini cha oda: vipande 3","Add":"Ongeza","more pieces":"vipande zaidi","more piece":"kipande zaidi","Minimum order reached":"Umefikia kiwango cha chini cha oda","Child (optional)":"Mtoto (si unataka)","Child first name":"Jina la kwanza la mtoto","My cart":"Kikapu changu","View my cart":"Tazama kikapu","Your cart is empty":"Kikapu chako ni tupu","Subtotal":"Jumla ya nguo","Delivery":"Usafirishaji","Total":"Jumla kuu",
"Where do we deliver?":"Tunakupelekea wapi?","Choose your region":"Chagua mkoa wako","Fee to be confirmed by Angel":"Gharama itathibitishwa na Angel","Your name":"Jina lako",
"Delivery fees are paid by the customer. The price shown is an estimate: Angel confirms the exact fee on WhatsApp before you pay. Outside Dar es Salaam we send by bus.":"Gharama za usafirishaji hulipwa na mteja. Bei inayoonyeshwa ni kadirio tu: Angel atakuthibitishia gharama kamili kwenye WhatsApp kabla ya kulipa. Nje ya Dar es Salaam tunatuma kwa basi.",
"Send my cart on WhatsApp":"Tuma kikapu kwenye WhatsApp","Remove":"Ondoa","Delivery available all over Tanzania":"Tunafikisha Tanzania nzima","Delivery all over Tanzania":"Tunafikisha Tanzania nzima","Other region":"Mkoa mwingine","Continue shopping":"Endelea kuchagua","to be confirmed":"itathibitishwa",
"📦 Delivery all over Tanzania":"📦 Tunafikisha Tanzania nzima","Delivery possible all over Tanzania":"Usafirishaji unawezekana Tanzania nzima","Region":"Mkoa","Name":"Jina",
"🎄 Christmas is coming — <b>new pieces every week</b> · Delivery all over Tanzania":"🎄 Krismasi inakaribia — <b>nguo mpya kila wiki</b> · Tunafikisha Tanzania nzima",
"Shop all":"Nguo zote","Christmas":"Krismasi","Videos":"Video","Join us":"Jiunge nasi",
"Dressed for<br>the <em>season</em>":"Wavishe kwa<br>msimu wa <em>sikukuu</em>",
"Carefully chosen preloved pieces. One of each — when it is gone, it is gone.":"Nguo za watoto zilizochaguliwa kwa makini. Kipande kimoja tu — kikiisha, kimeisha.",
"Shop the collection →":"Tazama mkusanyiko →",
"👗 <b>One of each piece</b>":"👗 <b>Kipande kimoja kimoja</b>",
"📦 <b>Delivery</b> all over Tanzania":"📦 <b>Tunafikisha</b> Tanzania nzima",
"💬 Order on <b>WhatsApp</b>":"💬 Agiza kupitia <b>WhatsApp</b>",
"🎂 <b>Birthday gift</b> for every child":"🎂 <b>Zawadi ya siku ya kuzaliwa</b> kwa kila mtoto",
"Find their size in two taps":"Pata saizi yao kwa mibonyezo miwili",
"Who are we dressing?":"Tunamvisha nani?","Girls":"Wasichana","Boys":"Wavulana",
"All ages":"Umri wote","0 – 2 y":"Miaka 0 – 2","2 – 5 y":"Miaka 2 – 5","5 – 8 y":"Miaka 5 – 8","8 y +":"Miaka 8+",
"Everything in store":"Kila kitu dukani","The collection":"Mkusanyiko","All sizes":"Saizi zote","All types":"Aina zote",
"Christmas 2026":"Krismasi 2026","Something special<br>under the tree":"Kitu maalum<br>chini ya mti",
"Party dresses, smart shirts and little sets — ready for the holidays. Tell us the age, we will put a few pieces aside.":"Magauni ya sherehe, mashati maridadi na seti ndogo — tayari kwa sikukuu. Tuambie umri, tutakutunzia vipande vichache.",
"Ask for Christmas pieces":"Omba nguo za Krismasi",
"A little look inside":"Mtazame kidogo ndani","See the pieces in motion":"Tazama nguo kwenye video",
"For our families":"Kwa familia zetu","Join us, and we will<br>remember their size":"Jiunge nasi, nasi<br>tutakumbuka saizi yao",
"Tell us your children's ages once. Every time something arrives in their size, you hear about it first — before it goes on the website.":"Tuambie umri wa watoto wako mara moja. Kila kitu kikifika kwa saizi yao, unajua kwanza — kabla hakijawekwa kwenye tovuti.",
"🎂 <b>The birthday gift.</b> We note every child's birthday. On their first order after it, you get <b>−10%</b>.":"🎂 <b>Zawadi ya siku ya kuzaliwa.</b> Tunaandika siku ya kuzaliwa ya kila mtoto. Kwenye oda yao ya kwanza baada ya hapo, unapata <b>punguzo la 10%</b>.",
"Your name":"Jina lako","Your WhatsApp number":"Namba yako ya WhatsApp","+ Add another child":"+ Ongeza mtoto mwingine","Send on WhatsApp":"Tuma kwa WhatsApp",
"This opens WhatsApp with your details ready — you send it yourself. We only use it to tell you about pieces in your children's sizes.":"Hii inafungua WhatsApp ikiwa na taarifa zako tayari — unatuma mwenyewe. Tunazitumia tu kukuambia kuhusu nguo za saizi za watoto wako.",
"Carefully chosen preloved clothes for girls and boys in Dar es Salaam. One of each piece.":"Nguo za watoto za mtumba zilizochaguliwa kwa makini, wasichana na wavulana, Dar es Salaam. Kipande kimoja kimoja.",
"Shop":"Duka","Contact":"Mawasiliano","All pieces":"Nguo zote","By age":"Kwa umri",
"Delivery available":"Tunafikisha mahali ulipo","Girls &amp; Boys · 0–14 years":"Wasichana na Wavulana · Miaka 0–14","Send order":"Tuma oda",
/* dynamic */
"IN YOUR ORDER":"KATIKA ODA YAKO","Nothing in this size yet":"Hakuna nguo ya saizi hii bado",
"New pieces arrive every week — message us and we will look out for it.":"Nguo mpya zinafika kila wiki — tutumie ujumbe, tutakutafutia.",
"Could not load the shop":"Imeshindwa kupakia duka","Please check your connection and reload the page.":"Tafadhali angalia mtandao wako kisha pakia ukurasa upya.",
"Size":"Saizi","Type":"Aina","For":"Kwa","Stock":"Akiba","One piece only":"Kipande kimoja tu",
"Remove from my order":"Ondoa kwenye oda yangu","Add to my order":"Ongeza kwenye oda yangu","Order on WhatsApp":"Agiza kwa WhatsApp",
"We confirm on WhatsApp that the piece is still available.":"Tunathibitisha kwenye WhatsApp kama kipande bado kipo.",
"Removed from your order":"Imeondolewa kwenye oda yako","Added to your order":"Imeongezwa kwenye oda yako",
"Child":"Mtoto","First name":"Jina la kwanza","Girl or boy":"Msichana au mvulana","Girl":"Msichana","Boy":"Mvulana","Unisex":"Wote","Date of birth":"Tarehe ya kuzaliwa",
"5 children maximum":"Watoto 5 tu kwa kiwango cha juu","Please write your name":"Tafadhali andika jina lako","Please write your WhatsApp number":"Tafadhali andika namba yako ya WhatsApp","Please add at least one child":"Tafadhali ongeza angalau mtoto mmoja",
"piece":"kipande","pieces":"vipande","for girls":"kwa wasichana","for boys":"kwa wavulana",
"Top / T-shirt":"Fulana / Juu","Shorts":"Kaptula","Dress":"Gauni","Pants / Jeans":"Suruali / Jinzi","Leggings":"Legi","Skirt":"Sketi","Jacket":"Koti"
};
var tr = function(s){ return LANG === "sw" && SW[s] ? SW[s] : s; };
var sizeLbl = function(s){
  if (LANG !== "sw" || !s) return s;
  var m = /^(\d+)-(\d+)([my])$/.exec(s); if (!m) return s;
  return (m[3] === "m" ? "miezi " : "miaka ") + m[1] + "-" + m[2];
};
var PHASE = document.documentElement.getAttribute("data-phase") || "xmas";
(function(){ var a=document.querySelector(".announce"); if(!a) return;
  if(PHASE==="ny") a.innerHTML="🎆 Happy New Year 2027 — <b>new pieces every week</b> · Delivery all over Tanzania";
  else if(PHASE==="normal") a.innerHTML="New pieces every week · Delivery all over Tanzania"; })();
function applyLang(){
  document.documentElement.lang = LANG;
  Array.prototype.forEach.call(document.querySelectorAll("[data-t]"), function(el){
    if (el._en == null) el._en = el.innerHTML.trim();
    el.innerHTML = tr(el._en);
  });
  Array.prototype.forEach.call(document.querySelectorAll("#langBtn [data-l]"), function(b){
    b.classList.toggle("on", b.dataset.l === LANG); });
  var q = $("#fQ"); if (q) q.placeholder = "#012"; if (window._setPh) window._setPh();
}
var wa = function(text){ return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(text); };
var title = function(i){ return (i.desc && i.desc.length > 2) ? i.desc : i.cat; };

function load(){ try{ var r = localStorage.getItem("paf_basket"); return r ? JSON.parse(r) : []; }catch(e){ return []; } }
function save(){ try{ localStorage.setItem("paf_basket", JSON.stringify(basket)); }catch(e){} }

function toast(msg){
  var t = $("#toast"); t.textContent = msg; t.classList.add("on");
  clearTimeout(window._tt); window._tt = setTimeout(function(){ t.classList.remove("on"); }, 1900);
}

/* ---------- cards ---------- */
var AI={};
function cardSrc(i){ return (AI[i.id] ? 'img/a/' : 'img/p/') + i.id + '.webp'; }
var NEWDAYS=7, DEMO=/[?&]new=demo/.test(location.search);
function isNew(i){
  if (DEMO) return i.no % 5 === 0;
  var t = Date.parse(i.at); return t && (Date.now() - t) < NEWDAYS*864e5;
}
function cardHTML(i){
  var inB = basket.indexOf(i.id) > -1;
  return '<button class="it" data-id="' + i.id + '">'
    + '<span class="im' + (AI[i.id] ? ' ai' : '') + '"><img loading="lazy" src="' + cardSrc(i) + '" alt="' + esc(title(i)) + '" width="210" height="210">'
    + '<span class="ref">' + no3(i.no) + '</span>'
    + (isNew(i) ? '<span class="nw"><b>' + tr("NEW") + '</b><i>✨</i></span>' : '')
    + (inB ? '<span class="chk">' + tr("IN YOUR ORDER") + '</span>' : '')
    + '</span>'
    + '<span class="nm">' + esc(title(i)) + '</span>'
    + '<span class="sz">' + esc(sizeLbl(i.size)) + ' · ' + esc(tr(i.cat)) + '</span>'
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
  var who = filt.g === "Girl" ? " " + tr("for girls") : filt.g === "Boy" ? " " + tr("for boys") : "";
  var def = AGES.filter(function(a){ return a.key === filt.age; })[0];
  $("#pickCount").textContent = n + " " + tr(n===1?"piece":"pieces") + who + (def ? " · " + tr(def.label) : "");
}
var XMAS=[114,3,84,8,4,9,112,111,118,113,115,105,2,90,76,72,107,39,74];
function renderX(){
  var g=$("#xgrid"); if(!g) return;
  var list=XMAS.map(function(n){ return ITEMS.filter(function(i){return i.no===n;})[0]; }).filter(Boolean);
  g.innerHTML=list.map(cardHTML).join("");
}
function render(){
  var list = visible().map(function(x,k){ return [x,k]; }).sort(function(a,b){
    var d = (AI[b[0].id]?1:0) - (AI[a[0].id]?1:0); return d || a[1]-b[1];
  }).map(function(p){ return p[0]; });
  renderX();
  $("#count").textContent = list.length ? list.length + " " + tr("pieces") : "";
  $("#grid").innerHTML = list.length
    ? list.map(cardHTML).join("")
    : '<div class="empty"><b>' + tr("Nothing in this size yet") + '</b>' + tr("New pieces arrive every week — message us and we will look out for it.") + '</div>';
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
    + '<div class="pleft"><img class="big' + (AI[i.id] ? ' ai' : '') + '" id="bigimg" src="' + cardSrc(i) + '" alt="' + esc(title(i)) + '" width="440" height="440">'
    + (AI[id] ? '<div class="thumbs"><button class="on" data-src="img/a/' + id + '.webp" aria-label="Photo 1"><img src="img/a/' + id + '.webp" alt=""></button><button data-src="img/p/' + id + '.webp" aria-label="Photo 2"><img src="img/p/' + id + '.webp" alt=""></button></div>' : '') + '</div>'
    + '<div class="pbody">'
    + '<div class="pref">' + no3(i.no) + '</div>'
    + '<h3 class="pnm">' + esc(title(i)) + '</h3>'
    + '<div class="ppr">' + money(i.price) + ' <span>TSh</span></div>'
    + '<dl class="pmeta">'
    + '<div><dt>' + tr("Size") + '</dt><dd>' + esc(sizeLbl(i.size)) + '</dd></div>'
    + '<div><dt>' + tr("Type") + '</dt><dd>' + esc(tr(i.cat)) + '</dd></div>'
    + '<div><dt>' + tr("For") + '</dt><dd>' + esc(tr(i.g)) + '</dd></div>'
    + '<div><dt>' + tr("Stock") + '</dt><dd>' + tr("One piece only") + '</dd></div>'
    + '</dl>'
    + '<button class="btn ' + (inB ? 'rm' : 'add') + '" data-tog="' + i.id + '">'
    + tr(inB ? 'Remove from my order' : 'Add to my order') + '</button>'
    + '<a class="btn wa" href="' + (LANG==="sw" ? wa("Habari Pure Angel Finds! Ningependa kuagiza " + no3(i.no) + " — " + title(i) + " — " + sizeLbl(i.size) + " — " + money(i.price) + " TSh. Bado ipo?") : wa("Hi Pure Angel Finds! I would like to order " + no3(i.no) + " — " + title(i) + " — " + i.size + " — " + money(i.price) + " TSh. Is it still available?")) + '" target="_blank" rel="noopener">'
    + '<svg viewBox="0 0 48 48"><path fill="currentColor" d="M24 4C13 4 4 13 4 24c0 3.5.9 6.8 2.6 9.8L4 44l10.5-2.5c2.9 1.6 6.1 2.5 9.5 2.5 11 0 20-9 20-20S35 4 24 4zm11.5 25.6c-.5 1.4-2.8 2.7-3.9 2.8-1 .1-2.3.2-3.7-.2-.8-.3-1.9-.6-3.3-1.2-5.8-2.5-9.6-8.3-9.9-8.7-.3-.4-2.4-3.2-2.4-6.1s1.5-4.3 2-4.9c.5-.6 1.1-.7 1.5-.7h1.1c.3 0 .8-.1 1.3 1 .5 1.2 1.7 4.1 1.8 4.4.1.3.2.6 0 1-.2.4-.3.6-.6.9l-.9 1c-.3.3-.6.6-.3 1.2.3.6 1.5 2.5 3.2 4 2.2 1.9 4 2.5 4.6 2.8.6.3.9.2 1.2-.1.3-.4 1.4-1.7 1.8-2.2.4-.6.8-.5 1.3-.3.5.2 3.4 1.6 3.9 1.9.6.3 1 .4 1.1.7.2.2.2 1.3-.3 2.7z"/></svg>'
    + tr('Order on WhatsApp') + '</a>'
    + '<p class="note ship">📦 ' + tr("Delivery possible all over Tanzania") + '</p>'
    + '<p class="note min">🛍️ ' + tr("Minimum order: 3 pieces") + '</p>'
    + '<p class="note">' + tr("We confirm on WhatsApp that the piece is still available.") + '</p>'
    + '</div></div>';
  $("#sheet").hidden = false;
  document.body.style.overflow = "hidden";
}
function closeSheet(){ $("#sheet").hidden = true; $("#sheet").innerHTML = ""; document.body.style.overflow = ""; }

/* ---------- basket ---------- */
function toggle(id){
  var k = basket.indexOf(id);
  if (k > -1){ basket.splice(k,1); toast(tr("Removed from your order")); }
  else { basket.push(id); toast(tr("Added to your order")); }
  save(); paintBasket(); render();
}
function paintBasket(){
  basket = basket.filter(function(id){ return ITEMS.some(function(i){ return i.id === id; }); });
  var chosen = ITEMS.filter(function(i){ return basket.indexOf(i.id) > -1; });
  var total = chosen.reduce(function(a,i){ return a + (i.price||0); }, 0);
  var cb1=$("#cBadge1"), cb2=$("#cBadge2"), f=$("#cartFab"), n=chosen.length;
  if(cb1){ cb1.textContent=n; cb1.hidden=!n; } if(cb2) cb2.textContent=n; if(f) f.hidden=!n;
  if(n!==window._pn){ [$("#cartTab"),f].forEach(function(el){ if(!el) return; el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }); window._pn=n; }
  $("#bask").classList.toggle("on", false);
  $("#bCount").textContent = chosen.length + " " + tr(chosen.length>1?"pieces":"piece");
  $("#bTotal").textContent = money(total) + " TSh";
}
function sendBasket(){
  var chosen = ITEMS.filter(function(i){ return basket.indexOf(i.id) > -1; });
  if (!chosen.length) return;
  var total = chosen.reduce(function(a,i){ return a + (i.price||0); }, 0);
  var lines = chosen.map(function(i){
    return no3(i.no) + " — " + title(i) + " — " + i.size + " — " + money(i.price) + " TSh";
  }).join("\n");
  window.open(wa(LANG==="sw"
    ? "Habari Pure Angel Finds! Ningependa kuagiza:\n" + lines + "\n\nJumla: " + money(total) + " TSh\nBado zipo?"
    : "Hi Pure Angel Finds! I would like to order:\n" + lines + "\n\nTotal: " + money(total) + " TSh\nAre they still available?"), "_blank", "noopener");
}


/* ---------- cart ---------- */
var REGIONS=["Dar es Salaam","Zanzibar","Arusha","Mwanza","Dodoma","Mbeya","Morogoro","Tanga","Moshi (Kilimanjaro)","Other region"];
var FEES={"Dar es Salaam":5000,"Morogoro":4000,"Dodoma":6000,"Tanga":6000,"Arusha":8000,"Moshi (Kilimanjaro)":8000,"Mbeya":8000,"Mwanza":10000,"Zanzibar":10000}; /* ESTIMATES — Angel confirms real bus/boda price */ /* e.g. {"Dar es Salaam":5000,"Arusha":8000} — empty = Angel confirms the fee */
var ORDER_URL="https://script.google.com/macros/s/AKfycbzLQwWVs67lmcoLwMZuoV1kEO1PRB5HeFRt9lbx60lzPO7tKU0NKep6do8whCknZMji/exec";
var cartRegion="", cartName="", cartLast="", cartPhone="", cartAddr="", cartKid="", cartKg="Girl", cartKb="";
try{ cartRegion=localStorage.getItem("paf_region")||""; cartName=localStorage.getItem("paf_name")||""; cartLast=localStorage.getItem("paf_last")||""; cartPhone=localStorage.getItem("paf_phone")||""; cartAddr=localStorage.getItem("paf_addr")||""; cartKid=localStorage.getItem("paf_kid")||""; cartKg=localStorage.getItem("paf_kg")||"Girl"; cartKb=localStorage.getItem("paf_kb")||""; }catch(e){}
var MINPCS=3;
function chosenItems(){ return ITEMS.filter(function(i){ return basket.indexOf(i.id) > -1; }); }
function feeOf(){
  var a=(cartRegion||"").toLowerCase(); if(!a) return null;
  var map={"dar es salaam":"Dar es Salaam","dar":"Dar es Salaam","temeke":"Dar es Salaam","kariakoo":"Dar es Salaam","goba":"Dar es Salaam","zanzibar":"Zanzibar","unguja":"Zanzibar","pemba":"Zanzibar","arusha":"Arusha","mwanza":"Mwanza","dodoma":"Dodoma","mbeya":"Mbeya","morogoro":"Morogoro","tanga":"Tanga","moshi":"Moshi (Kilimanjaro)","kilimanjaro":"Moshi (Kilimanjaro)"};
  for(var k in map){ if(a.indexOf(k)>-1 && FEES[map[k]]!=null) return FEES[map[k]]; }
  return null;
}
function openCart(){
  var ch=chosenItems(), sub=ch.reduce(function(a,i){return a+(i.price||0);},0), fee=feeOf();
  var h='<div class="cartp" role="dialog" aria-label="'+tr("My cart")+'"><button class="x" data-cclose aria-label="Close">×</button>'
   +'<h3 class="ctt">🛍️ '+tr("My cart")+'</h3>';
  if(!ch.length){ h+='<p class="cempty">'+tr("Your cart is empty")+'</p><button class="btn add" data-cclose>'+tr("Continue shopping")+'</button></div>'; }
  else{
    var miss=Math.max(0,MINPCS-ch.length);
    h+='<div class="cmin'+(miss?' warn':' ok')+'">'+(miss?'⚠️ '+tr("Minimum order: 3 pieces")+' · '+tr("Add")+' '+miss+' '+tr(miss>1?"more pieces":"more piece"):'✅ '+tr("Minimum order reached"))+'</div>';
    h+='<ul class="clist">'+ch.map(function(i){
      return '<li><img src="'+cardSrc(i)+'" alt="" class="'+(AI[i.id]?'ai':'')+'"><div class="ci"><b>'+no3(i.no)+' · '+esc(title(i))+'</b><span>'+esc(sizeLbl(i.size))+'</span><em>'+money(i.price)+' TSh</em></div><button class="crm" data-crm="'+i.id+'" aria-label="'+tr("Remove")+'">×</button></li>';
    }).join("")+'</ul>'
    +'<div class="cdel"><div class="cdh">📦 '+tr("Where do we deliver?")+'</div>'
    +'<input id="cReg" type="text" placeholder="'+tr("Town or region")+'" value="'+esc(cartRegion)+'"><div class="cex">'+tr("Example: Dar es Salaam, Temeke · Mbeya · Arusha")+'</div>'
    +'<textarea id="cAddr" rows="2" placeholder="'+tr("Exact address or landmark")+'">'+esc(cartAddr)+'</textarea>'
    +'<p class="cn">'+tr("Delivery fees are paid by the customer. The price shown is an estimate: Angel confirms the exact fee on WhatsApp before you pay. Outside Dar es Salaam we send by bus.")+'</p></div>'
    +'<div class="ccus"><div class="cdh">👤 '+tr("Your details")+'</div>'
    +'<div class="c2"><input id="cName" type="text" autocomplete="given-name" placeholder="'+tr("First name")+'" value="'+esc(cartName)+'"><input id="cLast" type="text" autocomplete="family-name" placeholder="'+tr("Last name")+'" value="'+esc(cartLast)+'"></div>'
    +'<input id="cPhone" type="tel" inputmode="tel" autocomplete="tel" placeholder="'+tr("Phone number")+' (+255…)" value="'+esc(cartPhone)+'">'
    +'<div class="cdh ck">👶 '+tr("Child (optional)")+'</div>'
    +'<input id="cKid" type="text" placeholder="'+tr("Child first name")+'" value="'+esc(cartKid)+'">'
    +'<div class="c2"><select id="cKg"><option value="Girl"'+(cartKg==="Girl"?' selected':'')+'>'+tr("Girl")+'</option><option value="Boy"'+(cartKg==="Boy"?' selected':'')+'>'+tr("Boy")+'</option></select><input id="cKb" type="date" title="'+tr("Date of birth")+'" value="'+esc(cartKb)+'"></div></div>'
    +'<div class="ctot"><div><span>'+tr("Subtotal")+'</span><b>'+money(sub)+' TSh</b></div>'
    +'<div><span>'+tr("Delivery")+'</span><b id="cFee">'+(fee!=null?'≈ '+money(fee)+' TSh':tr("Fee to be confirmed by Angel"))+'</b></div>'
    +'<div class="cg"><span>'+tr("Total")+'</span><b id="cTot">'+(fee!=null?'≈ ':'')+money(sub+(fee||0))+' TSh'+(fee==null?' +':'')+'</b></div></div>'
    +'<button class="btn wa'+(miss?' dis':'')+'" data-csend><svg viewBox="0 0 48 48"><path fill="currentColor" d="M24 4C13 4 4 13 4 24c0 3.5.9 6.8 2.6 9.8L4 44l10.5-2.5c2.9 1.6 6.1 2.5 9.5 2.5 11 0 20-9 20-20S35 4 24 4zm11.5 25.6c-.5 1.4-2.8 2.7-3.9 2.8-1 .1-2.3.2-3.7-.2-.8-.3-1.9-.6-3.3-1.2-5.8-2.5-9.6-8.3-9.9-8.7-.3-.4-2.4-3.2-2.4-6.1s1.5-4.3 2-4.9c.5-.6 1.1-.7 1.5-.7h1.1c.3 0 .8-.1 1.3 1 .5 1.2 1.7 4.1 1.8 4.4.1.3.2.6 0 1-.2.4-.3.6-.6.9l-.9 1c-.3.3-.6.6-.3 1.2.3.6 1.5 2.5 3.2 4 2.2 1.9 4 2.5 4.6 2.8.6.3.9.2 1.2-.1.3-.4 1.4-1.7 1.8-2.2.4-.6.8-.5 1.3-.3.5.2 3.4 1.6 3.9 1.9.6.3 1 .4 1.1.7.2.2.2 1.3-.3 2.7z"/></svg>'+tr("Send my cart on WhatsApp")+'</button>'
    +'<button class="btn rm" data-cclose>'+tr("Continue shopping")+'</button></div>';
  }
  var c=$("#cartSheet"), was=!c.hidden, old=was&&c.querySelector(".cartp")?c.querySelector(".cartp").scrollTop:0;
  c.innerHTML=h; c.hidden=false; document.body.style.overflow="hidden";
  var p=c.querySelector(".cartp"); if(p&&was){ p.style.animation="none"; p.scrollTop=old; }
}
function closeCart(){ var c=$("#cartSheet"); c.hidden=true; c.innerHTML=""; document.body.style.overflow=""; }
function sendCart(){
  var ch=chosenItems(); if(!ch.length) return;
  if(ch.length<MINPCS){ var mb=$("#cartSheet .cmin"); if(mb){ mb.classList.remove("shake"); void mb.offsetWidth; mb.classList.add("shake"); mb.scrollIntoView({block:"center"}); } return; }
  var sub=ch.reduce(function(a,i){return a+(i.price||0);},0), fee=feeOf(), sw=LANG==="sw";
  var lines=ch.map(function(i){ return no3(i.no)+" — "+title(i)+" — "+(sw?sizeLbl(i.size):i.size)+" — "+money(i.price)+" TSh"; }).join("\n");
  if(!cartName.trim()||!cartPhone.trim()){ var m=$("#cartSheet .ccus"); if(m){ m.classList.add("need"); m.scrollIntoView({block:"center"}); (!cartName.trim()?$("#cName"):$("#cPhone")).focus(); } return; }
  var msg=(sw?"Habari Pure Angel Finds! Ningependa kuagiza:\n":"Hi Pure Angel Finds! I would like to order:\n")+lines
   +"\n\n"+(sw?"Jumla ya nguo: ":"Subtotal: ")+money(sub)+" TSh"
   +"\n"+(sw?"Usafirishaji: ":"Delivery: ")+(fee!=null?"≈ "+money(fee)+" TSh ("+(sw?"kadirio":"estimate")+")":(sw?"tafadhali nithibitishie gharama":"please confirm the fee"))
   +"\n\n"+(sw?"Mteja":"Customer")+":"
   +"\n"+(sw?"Jina: ":"Name: ")+(cartName||"-")+" "+cartLast
   +"\n"+(sw?"Simu: ":"Phone: ")+(cartPhone||"-")
   +"\n"+(sw?"Eneo: ":"Town: ")+(cartRegion||"-")
   +"\n"+(sw?"Anwani kamili: ":"Exact address: ")+(cartAddr||"-")
   +(cartKid||cartKb?"\n"+(sw?"Mtoto: ":"Child: ")+(cartKid||"-")+" ("+(cartKg==="Boy"?(sw?"Mvulana":"Boy"):(sw?"Msichana":"Girl"))+")"+(cartKb?" — "+cartKb:""):"")
   +"\n\n"+(sw?"Bado zipo?":"Are they still available?");
  try{ if(ORDER_URL){ fetch(ORDER_URL,{method:"POST",mode:"no-cors",keepalive:true,headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({
    ids:ch.map(function(i){return i.id;}), items:lines, subtotal:sub, fee:fee, first:cartName, last:cartLast, phone:cartPhone, town:cartRegion, address:cartAddr,
    child:cartKid, childGender:cartKg, childBirth:cartKb, lang:LANG, hp:""})}); } }catch(x){}
  window.open(wa(msg),"_blank","noopener");
}

/* ---------- join ---------- */
function kidRow(n){
  return '<div class="kid" data-kid>'
    + '<div class="kh">' + tr("Child") + ' ' + n + '<button type="button" data-delkid aria-label="Remove">×</button></div>'
    + '<label>' + tr("First name") + '</label><input data-kname placeholder="Amina">'
    + '<div class="two">'
    + '<div><label>' + tr("Girl or boy") + '</label><select data-kgender><option value="Girl">' + tr("Girl") + '</option><option value="Boy">' + tr("Boy") + '</option></select></div>'
    + '<div><label>' + tr("Date of birth") + '</label><input data-kbirth type="date"></div>'
    + '</div></div>';
}
function renumber(){
  var rows = document.querySelectorAll("#kids [data-kid]");
  Array.prototype.forEach.call(rows, function(r,k){
    r.querySelector(".kh").childNodes[0].nodeValue = tr("Child") + " " + (k+1);
    r.querySelector("[data-delkid]").style.display = rows.length > 1 ? "" : "none";
  });
}
function addKid(){
  if (document.querySelectorAll("#kids [data-kid]").length >= 5){ toast(tr("5 children maximum")); return; }
  $("#kids").insertAdjacentHTML("beforeend", kidRow(document.querySelectorAll("#kids [data-kid]").length + 1));
  renumber();
}
function submitJoin(e){
  e.preventDefault();
  var name = $("#jName").value.trim(), phone = $("#jPhone").value.trim();
  if (!name){ $("#jName").focus(); toast(tr("Please write your name")); return; }
  if (phone.replace(/\D/g,"").length < 9){ $("#jPhone").focus(); toast(tr("Please write your WhatsApp number")); return; }
  var kids = [];
  Array.prototype.forEach.call(document.querySelectorAll("#kids [data-kid]"), function(r){
    var kn = r.querySelector("[data-kname]").value.trim();
    var kg = r.querySelector("[data-kgender]").value;
    var kb = r.querySelector("[data-kbirth]").value;
    if (kn || kb) kids.push("- " + (kn || "(no name)") + ", " + kg + (kb ? ", born " + kb : ""));
  });
  if (!kids.length){ toast(tr("Please add at least one child")); return; }
  window.open(wa(LANG==="sw"
    ? "Habari Pure Angel Finds! Nataka kujiunga ili nipate habari za nguo mpya za watoto wangu.\n\nJina: " + name + "\nWhatsApp: " + phone + "\n\nWatoto wangu:\n" + kids.join("\n") + "\n\nTafadhali niambie kitu kikifika kwa saizi yao. Asante!"
    : "Hi Pure Angel Finds! I want to join and hear about new pieces for my children.\n\n" + "Name: " + name + "\nWhatsApp: " + phone + "\n\nMy children:\n" + kids.join("\n") + "\n\nPlease tell me when something arrives in their size. Asante!"), "_blank", "noopener");
}

/* ---------- boot ---------- */
function switchLang(){
  applyLang();
  var fs=$("#fSize"), fc=$("#fCat"), vs=fs.value, vc=fc.value;
  Array.prototype.forEach.call(fs.options, function(o){ if(o.value) o.textContent = sizeLbl(o.value); });
  Array.prototype.forEach.call(fc.options, function(o){ if(o.value) o.textContent = tr(o.value); });
  Array.prototype.forEach.call(document.querySelectorAll("#kids [data-kid]"), function(r){
    var lb = r.querySelectorAll("label"); lb[0].textContent = tr("First name"); lb[1].textContent = tr("Girl or boy"); lb[2].textContent = tr("Date of birth");
    var o = r.querySelectorAll("[data-kgender] option"); o[0].textContent = tr("Girl"); o[1].textContent = tr("Boy");
  });
  waLinks(); renumber(); paintPick(); render(); paintBasket();
  if (!$("#sheet").hidden){ var id = $("#sheet").querySelector("[data-tog]"); if (id) openItem(id.dataset.tog); }
}
function fillSelects(){
  var sizes = SIZE_ORDER.filter(function(s){ return ITEMS.some(function(i){ return i.size === s; }); });
  ITEMS.forEach(function(i){ if (i.size && sizes.indexOf(i.size) === -1) sizes.push(i.size); });
  var cats = []; ITEMS.forEach(function(i){ if (i.cat && cats.indexOf(i.cat) === -1) cats.push(i.cat); });
  cats.sort();
  $("#fSize").insertAdjacentHTML("beforeend", sizes.map(function(s){ return '<option value="' + esc(s) + '">' + esc(sizeLbl(s)) + '</option>'; }).join(""));
  $("#fCat").insertAdjacentHTML("beforeend", cats.map(function(c){ return '<option value="' + esc(c) + '">' + esc(tr(c)) + '</option>'; }).join(""));
}

function waLinks(){
  var hello = wa(LANG==="sw" ? "Habari Pure Angel Finds! Nimeona duka lenu mtandaoni." : "Hi Pure Angel Finds! I saw your shop online.");
  $("#topWa").href = hello; $("#fWa").href = hello; $("#heroWa").href = hello;
  $("#xmasWa").href = wa(LANG==="sw" ? "Habari Pure Angel Finds! Natafuta nguo za Krismasi. Mtoto wangu ana miaka ..." : "Hi Pure Angel Finds! I am looking for Christmas pieces. My child is ... years old.");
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
    var tb = e.target.closest(".thumbs button");
    if (tb) { var b = $("#bigimg"); b.src = tb.getAttribute("data-src"); b.classList.toggle("ai", tb.getAttribute("data-src").indexOf("img/a/") === 0); Array.prototype.forEach.call(tb.parentNode.children, function(x){ x.classList.toggle("on", x === tb); }); return; }
    if (e.target === this || e.target.closest("[data-close]")) { closeSheet(); return; }
    var t = e.target.closest("[data-tog]");
    if (t){ toggle(t.dataset.tog); openItem(t.dataset.tog); }
  });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape") { closeSheet(); closeCart(); } });
  $("#bSend").addEventListener("click", openCart);
  $("#bInfo").addEventListener("click", openCart);
  var ph=document.querySelectorAll("[data-ph]"); function setPh(){ Array.prototype.forEach.call(document.querySelectorAll("[data-ph]"), function(e){ e.placeholder=tr(e.getAttribute("data-ph")); }); } setPh(); window._setPh=setPh;
  if($("#pSend")) $("#pSend").addEventListener("click", function(){
    var n=$("#pName").value.trim(), t=$("#pType").value, q=$("#pQty").value, nd=$("#pNeed").value.trim(), sw=LANG==="sw";
    window.open(wa((sw?"Habari Pure Angel Finds! Naomba bei za jumla.":"Hi Pure Angel Finds! I would like wholesale prices.")
      +(n?"\n"+(sw?"Jina: ":"Name: ")+n:"")+(t?"\n"+(sw?"Biashara: ":"Business: ")+t:"")+(q?"\n"+(sw?"Vipande: ":"Pieces: ")+q:"")+(nd?"\n"+(sw?"Mahitaji: ":"Needs: ")+nd:"")),"_blank","noopener");
  });
  $("#cartTab").addEventListener("click", openCart); $("#cartFab").addEventListener("click", openCart);
  $("#cartSheet").addEventListener("click", function(e){
    if (e.target===this || e.target.closest("[data-cclose]")) { closeCart(); return; }
    var r=e.target.closest("[data-crm]"); if(r){ toggle(r.dataset.crm); openCart(); return; }
    if (e.target.closest("[data-csend]")) sendCart();
  });
  $("#cartSheet").addEventListener("input", function(e){
    if(e.target.id==="cReg"){ cartRegion=e.target.value; try{localStorage.setItem("paf_region",cartRegion);}catch(x){}
      var ch=chosenItems(), sub=ch.reduce(function(a,i){return a+(i.price||0);},0), fee=feeOf();
      $("#cFee").textContent = fee!=null ? "≈ "+money(fee)+" TSh" : tr("Fee to be confirmed by Angel");
      $("#cTot").textContent = (fee!=null?"≈ ":"")+money(sub+(fee||0))+" TSh"+(fee==null?" +":""); }
    var K={cName:["cartName","paf_name"],cLast:["cartLast","paf_last"],cPhone:["cartPhone","paf_phone"],cAddr:["cartAddr","paf_addr"],cKid:["cartKid","paf_kid"],cKg:["cartKg","paf_kg"],cKb:["cartKb","paf_kb"]}[e.target.id];
    if(K){ var v=e.target.value; if(K[0]==="cartName")cartName=v; else if(K[0]==="cartLast")cartLast=v; else if(K[0]==="cartPhone")cartPhone=v; else if(K[0]==="cartKid")cartKid=v; else if(K[0]==="cartKg")cartKg=v; else if(K[0]==="cartKb")cartKb=v; else cartAddr=v; try{localStorage.setItem(K[1],v);}catch(x){} var n=$("#cartSheet .ccus"); if(n&&cartName.trim()&&cartPhone.trim()) n.classList.remove("need"); } });
  $("#addKid").addEventListener("click", addKid);
  $("#joinForm").addEventListener("submit", submitJoin);
  $("#kids").addEventListener("click", function(e){
    var d = e.target.closest("[data-delkid]"); if (!d) return;
    d.closest("[data-kid]").remove(); renumber();
  });
  $("#langBtn").addEventListener("click", function(e){ var t = e.target.closest("[data-l]"); if (!t || t.dataset.l === LANG) return; LANG = t.dataset.l; try{ localStorage.setItem("paf_lang", LANG); }catch(e){} switchLang(); });
  waLinks();
}

fetch("ai.json?v=" + Date.now()).then(function(r){ return r.json(); }).then(function(a){ a.forEach(function(k){ AI[k] = 1; }); }).catch(function(){}).then(function(){ return fetch("data.json?v=" + Date.now()); }).then(function(r){ return r.json(); }).then(function(d){
  ITEMS = d.items || [];
  basket = load();
  applyLang(); fillSelects(); wire(); addKid();
  paintPick(); render(); paintBasket(); slides();
}).catch(function(){
  $("#grid").innerHTML = '<div class="empty"><b>Could not load the shop</b>Please check your connection and reload the page.</div>';
  wire();
});
})();

/* ---------- glitter (soft) ---------- */
(function(){
  var c=document.getElementById("snow"); if(document.documentElement.getAttribute("data-phase")==="normal"||!c||matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var x=c.getContext("2d"),W,H,P=[],N=innerWidth<700?34:62,K=["255,226,140","255,255,255","255,170,220","255,214,90"];
  function size(){W=c.width=innerWidth;H=c.height=innerHeight} size(); addEventListener("resize",size);
  function mk(i){return{x:Math.random()*W,y:Math.random()*H,r:1.4+Math.random()*3,p:Math.random()*6.3,s:.35+Math.random()*.8,vy:-(.05+Math.random()*.12),vx:(Math.random()-.5)*.1,k:K[i%K.length]}}
  for(var i=0;i<N;i++)P.push(mk(i));
  function star(px,py,r){x.beginPath();x.moveTo(px,py-r);x.quadraticCurveTo(px,py,px+r,py);x.quadraticCurveTo(px,py,px,py+r);x.quadraticCurveTo(px,py,px-r,py);x.quadraticCurveTo(px,py,px,py-r);x.fill()}
  (function t(){
    x.clearRect(0,0,W,H); x.globalCompositeOperation="lighter";
    P.forEach(function(q,i){q.p+=.028*q.s;q.x+=q.vx;q.y+=q.vy;if(q.y<-10||q.x<-10||q.x>W+10){P[i]=mk(i);P[i].y=H+8}
      var a=Math.pow(Math.max(0,Math.sin(q.p)),3)*.9; if(a<.02) return;
      var g=x.createRadialGradient(q.x,q.y,0,q.x,q.y,q.r*3);g.addColorStop(0,"rgba("+q.k+","+(a*.5)+")");g.addColorStop(1,"rgba("+q.k+",0)");
      x.fillStyle=g;x.beginPath();x.arc(q.x,q.y,q.r*3,0,6.3);x.fill();
      x.fillStyle="rgba("+q.k+","+a+")";star(q.x,q.y,q.r*(.6+a*.8))});
    requestAnimationFrame(t)})();
})();

/* pro photos: shown only if the files exist */
(function(){ var box=document.getElementById("pPhotos"); if(!box) return;
  [1,2,3].forEach(function(n){ var im=new Image(); im.alt=""; im.loading="lazy"; im.onload=function(){ box.appendChild(im); }; im.src="img/pro"+n+".webp"; }); })();

/* ---------- Happy New Year confetti (15-31 Jan, once per visitor) ---------- */
(function(){
  if(document.documentElement.getAttribute("data-phase")!=="ny"||matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try{ if(localStorage.getItem("paf_ny27")) return; localStorage.setItem("paf_ny27","1"); }catch(e){}
  var c=document.createElement("canvas"); c.setAttribute("aria-hidden","true");
  c.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:70";
  document.body.appendChild(c);
  var x=c.getContext("2d"),W=c.width=innerWidth,H=c.height=innerHeight,K=["#e0148c","#6a0f8a","#ffd400","#25D366","#ffffff","#ff7ac8"],P=[],t0=Date.now();
  for(var i=0;i<(W<700?110:190);i++){var a=Math.random()*6.283,v=6+Math.random()*9;
    P.push({x:W/2+(Math.random()-.5)*W*.3,y:H*.38,vx:Math.cos(a)*v,vy:Math.sin(a)*v-5,w:5+Math.random()*6,h:3+Math.random()*5,r:Math.random()*6,vr:(Math.random()-.5)*.4,k:K[i%K.length]});}
  (function f(){
    var e=Date.now()-t0; x.clearRect(0,0,W,H);
    P.forEach(function(q){q.vx*=.985;q.vy=q.vy*.985+.22;q.x+=q.vx;q.y+=q.vy;q.r+=q.vr;
      x.globalAlpha=Math.max(0,1-e/4200);x.save();x.translate(q.x,q.y);x.rotate(q.r);x.fillStyle=q.k;x.fillRect(-q.w/2,-q.h/2,q.w,q.h);x.restore();});
    if(e<4200) requestAnimationFrame(f); else c.remove();
  })();
})();
