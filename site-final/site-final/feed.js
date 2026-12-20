/* Main page ke liye: <script src="feed.js"></script> </body> se pehle lagayen
   Naya style: har post ek "folder" ki tarah dikhta hai, tap karne par pop-up mein khulta hai */
(function(){
  var CF="https://gosha-e-duroodsharif-live.pages.dev";
  var API=/pages\.dev$/i.test(location.hostname)?"":CF;
  function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
  function ytId(u){var m=u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|live\/|shorts\/))([\w-]{11})/);return m?m[1]:null}
  function full(x){return x.url.charAt(0)=="/"?API+x.url:x.url}

  /* ---------- CSS ---------- */
  var css=''
  +'#feed .fz-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:34px 22px;padding:26px 4px 10px}'
  +'.fz{position:relative;display:block;width:100%;border:0;background:none;padding:0;margin:0;font:inherit;color:inherit;cursor:pointer;text-align:center;-webkit-tap-highlight-color:transparent}'
  +'.fz-tab{position:absolute;top:-14px;right:14px;width:46%;height:20px;background:linear-gradient(#e4c46d,#c9a24a);border-radius:9px 9px 0 0;clip-path:polygon(0 0,82% 0,100% 100%,0 100%);z-index:1}'
  +'.fz-body{position:relative;height:178px;border-radius:6px 14px 14px 14px;background:linear-gradient(160deg,#e4c46d 0%,#b8892b 100%);box-shadow:0 10px 22px rgba(11,31,75,.22),inset 0 1px 0 rgba(255,255,255,.55);overflow:hidden;transition:transform .25s ease}'
  +'.fz-paper{position:absolute;left:12px;right:12px;top:14px;bottom:44px;border-radius:8px;background:#0b1f4b center/cover no-repeat;box-shadow:0 3px 10px rgba(0,0,0,.35);border:3px solid #fff;transform:rotate(-2deg);transition:transform .3s ease}'
  +'.fz-paper.ico{display:flex;align-items:center;justify-content:center;font-size:2.4rem;color:#e4c46d;background:radial-gradient(circle at 50% 30%,#1d4fa3,#0b1f4b)}'
  +'.fz-play{position:absolute;left:50%;top:50%;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:rgba(11,31,75,.78);color:#fff;display:flex;align-items:center;justify-content:center;font-size:1.1rem;padding-right:0}'
  +'.fz-front{position:absolute;left:0;right:0;bottom:0;height:62%;background:linear-gradient(180deg,#d9b350,#a97c22);border-radius:14px 14px 14px 14px;border-top:1px solid rgba(255,255,255,.55);box-shadow:0 -4px 10px rgba(0,0,0,.18);display:flex;align-items:center;justify-content:center;padding:6px 12px 8px}'
  +'.fz-front b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:1rem;line-height:1.9;color:#0b1f4b;text-shadow:0 1px 0 rgba(255,255,255,.45)}'
  +'.fz:hover .fz-body,.fz:focus-visible .fz-body{transform:translateY(-3px)}'
  +'.fz:hover .fz-paper,.fz:focus-visible .fz-paper{transform:rotate(0) translateY(-12px)}'
  +'.fz:focus-visible{outline:3px solid #d62839;outline-offset:6px;border-radius:12px}'
  /* pop-up */
  +'#fz-ov{position:fixed;inset:0;z-index:99999;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(5,12,32,.72);-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px)}'
  +'#fz-ov.on{display:flex;animation:fzfade .2s ease}'
  +'#fz-ov .fz-pop{position:relative;width:100%;max-width:560px;max-height:92vh;overflow:auto;background:#fffaf0;border-radius:6px 20px 20px 20px;border:2px solid #e4c46d;box-shadow:0 24px 60px rgba(0,0,0,.5);padding:20px 16px 18px;animation:fzpop .32s cubic-bezier(.2,.9,.3,1.15);color:#16261d;text-align:center}'
  +'#fz-ov .fz-pop::before{content:"";position:absolute;top:-16px;right:20px;width:110px;height:18px;background:linear-gradient(#e4c46d,#c9a24a);border-radius:9px 9px 0 0;clip-path:polygon(0 0,84% 0,100% 100%,0 100%)}'
  +'#fz-ov h3{margin:2px 34px 10px;font-size:1.25rem;line-height:2;color:#0b1f4b}'
  +'#fz-ov .fz-x{position:absolute;top:10px;left:10px;width:36px;height:36px;border-radius:50%;border:0;background:#0b1f4b;color:#fff;font-size:1.1rem;cursor:pointer;line-height:1}'
  +'#fz-ov .fz-x:focus-visible{outline:3px solid #d62839;outline-offset:2px}'
  +'#fz-ov .fz-cv{position:relative;width:100%;padding-top:56.25%;border-radius:12px;overflow:hidden;background:#000}'
  +'#fz-ov .fz-cv iframe{position:absolute;inset:0;width:100%;height:100%;border:0}'
  +'#fz-ov video,#fz-ov img.fz-img{display:block;width:100%;border-radius:12px;background:#000}'
  +'#fz-ov audio{width:100%;margin-top:6px}'
  +'#fz-ov a.fz-open{display:inline-block;margin-top:6px;padding:6px 22px;border-radius:20px;background:#0b1f4b;color:#fff;text-decoration:none}'
  +'@keyframes fzpop{from{opacity:0;transform:translateY(40px) scale(.9)}to{opacity:1;transform:none}}'
  +'@keyframes fzfade{from{opacity:0}to{opacity:1}}'
  +'@media (prefers-reduced-motion:reduce){#fz-ov.on,#fz-ov .fz-pop{animation:none}.fz-body,.fz-paper{transition:none}}'
  +'@media (max-width:420px){#feed .fz-grid{grid-template-columns:repeat(2,1fr);gap:30px 14px}.fz-body{height:150px}.fz-front b{font-size:.88rem}}';
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

  /* ---------- thumbnail ---------- */
  function thumb(x){
    var u=full(x),id=ytId(u);
    if(id)return {img:"https://img.youtube.com/vi/"+id+"/hqdefault.jpg",play:1};
    if(x.type=="image")return {img:u.indexOf("/upload/")>-1?u.replace("/upload/","/upload/w_500,q_auto/"):u};
    if(x.type=="video"&&u.indexOf("res.cloudinary.com")>-1&&u.indexOf("/upload/")>-1)
      return {img:u.replace("/upload/","/upload/so_1,w_500,q_auto/").replace(/\.\w+$/,".jpg"),play:1};
    if(x.type=="audio")return {icon:"🎧"};
    if(x.type=="video"||/facebook\.com|fb\.watch/i.test(u))return {icon:"▶",play:1};
    return {icon:"✦"};
  }

  /* ---------- pop-up media ---------- */
  function media(x){
    var u=full(x),e=esc(u),id=ytId(u);
    if(id)return '<div class="fz-cv"><iframe src="https://www.youtube.com/embed/'+id+'?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>';
    if(/facebook\.com|fb\.watch/i.test(u))return '<div class="fz-cv"><iframe src="https://www.facebook.com/plugins/video.php?href='+encodeURIComponent(u)+'&show_text=false" allowfullscreen></iframe></div>';
    if(x.type=="video")return '<video controls autoplay playsinline src="'+e+'"></video>';
    if(x.type=="audio")return '<div style="font-size:3rem;line-height:1.4">🎧</div><audio controls autoplay src="'+e+'"></audio>';
    if(x.type=="image")return '<img class="fz-img" alt="" src="'+e+'">';
    return '<a class="fz-open" href="'+e+'" target="_blank" rel="noopener">کھولیں</a>';
  }

  var about=document.getElementById("about");
  if(!about||document.getElementById("feed"))return;
  var sec=document.createElement("section");sec.id="feed";
  sec.innerHTML='<h2>تازہ پوسٹس</h2><div class="orn">✦ ✦ ✦</div><div class="fz-grid" id="g-feed"><p class="empty">لوڈ ہو رہا ہے...</p></div>';
  about.parentNode.insertBefore(sec,about);
  var nav=document.querySelector("nav div"),na=nav&&nav.querySelector('a[href="#about"]');
  if(nav){var a=document.createElement("a");a.href="#feed";a.textContent="تازہ پوسٹس";nav.insertBefore(a,na||null)}

  /* ---------- overlay ---------- */
  var ov=document.createElement("div");ov.id="fz-ov";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");
  ov.innerHTML='<div class="fz-pop"><button class="fz-x" aria-label="بند کریں">✕</button><h3></h3><div class="fz-m"></div></div>';
  document.body.appendChild(ov);
  var lastBtn=null;
  function openPop(x,btn){
    lastBtn=btn;
    ov.querySelector("h3").textContent=x.title||"";
    ov.querySelector("h3").style.display=x.title?"":"none";
    ov.querySelector(".fz-m").innerHTML=media(x);
    ov.classList.add("on");document.body.style.overflow="hidden";
    ov.querySelector(".fz-x").focus();
  }
  function closePop(){
    ov.classList.remove("on");document.body.style.overflow="";
    ov.querySelector(".fz-m").innerHTML="";   /* video / audio band ho jaye */
    if(lastBtn)lastBtn.focus();
  }
  ov.addEventListener("click",function(e){if(e.target===ov||e.target.classList.contains("fz-x"))closePop()});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&ov.classList.contains("on"))closePop()});

  /* ---------- feed ---------- */
  var items=[];
  fetch(API+"/api/feed").then(function(r){return r.json()}).then(function(list){
    var box=document.getElementById("g-feed");items=list;
    if(!list.length){box.innerHTML='<p class="empty">ابھی کوئی پوسٹ نہیں۔</p>';return}
    box.innerHTML=list.map(function(x,i){
      var t=thumb(x);
      var paper=t.img?'<div class="fz-paper" style="background-image:url(\''+esc(t.img)+'\')">'+(t.play?'<span class="fz-play">▶</span>':'')+'</div>'
                     :'<div class="fz-paper ico">'+t.icon+(t.play?'':'')+'</div>';
      return '<button type="button" class="fz" data-i="'+i+'"><span class="fz-tab"></span><span class="fz-body">'+paper+'<span class="fz-front"><b>'+esc(x.title||"پوسٹ")+'</b></span></span></button>';
    }).join("");
    box.onclick=function(e){var b=e.target.closest?e.target.closest(".fz"):null;if(b)openPop(items[+b.getAttribute("data-i")],b)};
  }).catch(function(){document.getElementById("g-feed").innerHTML='<p class="empty">پوسٹس لوڈ نہیں ہو سکیں۔</p>'});
})();
