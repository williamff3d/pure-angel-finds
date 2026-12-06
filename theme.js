/* Seasonal theme, switched by date (Tanzania time, UTC+3). No manual step needed.
   until 14 Jan 2027  -> "xmas"   (Christmas decorations)
   15-31 Jan 2027     -> "ny"     (normal site + Happy New Year effect)
   from 1 Feb 2027    -> "normal" (normal site)
   Preview any phase: add ?theme=xmas, ?theme=ny or ?theme=normal to the URL. */
(function(){
  var d = new Date(Date.now() + 3*3600*1000).toISOString().slice(0,10), p;
  p = d >= "2027-02-01" ? "normal" : d >= "2027-01-15" ? "ny" : "xmas";
  try{ var q = /[?&]theme=(xmas|ny|normal)\b/.exec(location.search); if(q) p = q[1]; }catch(e){}
  var h = document.documentElement; h.className += " ph-" + p; h.setAttribute("data-phase", p);
})();
