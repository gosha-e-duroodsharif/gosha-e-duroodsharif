/* Main page ke liye: <script src="feed.js"></script> </body> se pehle lagayen */
(function(){
  var CF="https://gosha-e-duroodsharif-live.pages.dev";
  var API=/pages\.dev$/i.test(location.hostname)?"":CF;
  function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
  function ytId(u){var m=u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|live\/|shorts\/))([\w-]{11})/);return m?m[1]:null}
  function media(x){
    var u=x.url.charAt(0)=="/"?API+x.url:x.url,e=esc(u),id=ytId(u);
    if(id)return '<div class="cv"><iframe referrerpolicy="strict-origin-when-cross-origin" src="https://www.youtube.com/embed/'+id+'" allow="encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>';
    if(/facebook\.com|fb\.watch/i.test(u))return '<div class="cv"><iframe src="https://www.facebook.com/plugins/video.php?href='+encodeURIComponent(u)+'&show_text=false" allowfullscreen loading="lazy"></iframe></div>';
    if(x.type=="video")return '<video controls preload="metadata" playsinline src="'+e+'" style="width:100%;border-radius:10px;margin-top:6px"></video>';
    if(x.type=="audio")return '<audio controls preload="none" src="'+e+'" style="width:100%;margin-top:8px"></audio>';
    if(x.type=="image")return '<img loading="lazy" src="'+e+'" alt="" style="width:100%;border-radius:10px;margin-top:6px">';
    return '<a href="'+e+'" target="_blank" rel="noopener">کھولیں</a>';
  }
  var about=document.getElementById("about");
  if(!about||document.getElementById("feed"))return;
  var sec=document.createElement("section");sec.id="feed";
  sec.innerHTML='<h2>تازہ پوسٹس</h2><div class="orn">✦ ✦ ✦</div><div class="grid" id="g-feed"><p class="empty">لوڈ ہو رہا ہے...</p></div>';
  about.parentNode.insertBefore(sec,about);
  var nav=document.querySelector("nav div"),na=nav&&nav.querySelector('a[href="#about"]');
  if(nav){var a=document.createElement("a");a.href="#feed";a.textContent="تازہ پوسٹس";nav.insertBefore(a,na||null)}
  fetch(API+"/api/feed").then(function(r){return r.json()}).then(function(list){
    var box=document.getElementById("g-feed");
    if(!list.length){box.innerHTML='<p class="empty">ابھی کوئی پوسٹ نہیں۔</p>';return}
    box.innerHTML=list.map(function(x){return '<div class="card"><div class="ic">✦</div><h3>'+esc(x.title||"")+'</h3>'+media(x)+'</div>'}).join("");
  }).catch(function(){document.getElementById("g-feed").innerHTML='<p class="empty">پوسٹس لوڈ نہیں ہو سکیں۔</p>'});
})();
