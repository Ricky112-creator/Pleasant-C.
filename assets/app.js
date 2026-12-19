(function(){
"use strict";
document.documentElement.classList.add("js");
var WA="254725153212"; /* guest house WhatsApp number, digits only, with country code */
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var rm=matchMedia("(prefers-reduced-motion:reduce)").matches,fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
function wa(m){return"https://wa.me/"+WA+"?text="+encodeURIComponent(m)}
$$("[data-wa]").forEach(function(a){a.href=wa("Hello Pleasant Comfort, I’d like to book a room.");a.target="_blank";a.rel="noopener"});
var nav=$("nav"),mb=$(".menu");
if(mb){mb.addEventListener("click",function(){var o=nav.classList.toggle("open");mb.setAttribute("aria-expanded",o);mb.textContent=o?"Close":"Menu"});
$$("nav a").forEach(function(a){a.addEventListener("click",function(){nav.classList.remove("open");mb.setAttribute("aria-expanded","false");mb.textContent="Menu"})});
addEventListener("keydown",function(e){if(e.key==="Escape"&&nav.classList.contains("open"))mb.click()})}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:0,rootMargin:"0px 0px -6% 0px"});
$$(".rv").forEach(function(el){io.observe(el)});
var tt=$("#toast"),tto;var toast=function(m){if(!tt)return;tt.textContent=m;tt.classList.add("on");clearTimeout(tto);tto=setTimeout(function(){tt.classList.remove("on")},2600)};
var introOn=!!$("#h1")&&!rm&&(function(){try{return !sessionStorage.getItem("pc-intro")}catch(e){return false}})();
var h=$("#h1");
if(h&&!rm){var txt=h.textContent,f=-(introOn?26:0),t=setInterval(function(){f++;var n=Math.floor(f/2),o="";for(var i=0;i<txt.length;i++)o+=(i<n||" .’".indexOf(txt[i])>-1)?txt[i]:"abcdefghijklmnopqrstuvwxyz"[Math.floor(Math.random()*26)];h.textContent=o;if(n>=txt.length){h.textContent=txt;clearInterval(t)}},38)}
var pn=$$(".pn");
pn.forEach(function(p){function go(){pn.forEach(function(q){q.classList.toggle("on",q===p);q.setAttribute("aria-expanded",q===p)})}p.addEventListener("click",go);if(fine)p.addEventListener("mouseenter",go)});
var tb=$("#top-btn");if(tb){tb.addEventListener("click",function(){scrollTo({top:0,behavior:rm?"auto":"smooth"})})}
setTimeout(function(){$$(".rv:not(.in)").forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0){e.classList.add("in");io.unobserve(e)}})},1200);
var bar=$("#bar"),hd=$("header"),orbs=$$(".orb"),tk=false;
function onS(){var y=scrollY,m=document.documentElement.scrollHeight-innerHeight;bar.style.transform="scaleX("+(m>0?y/m:0)+")";hd.classList.toggle("sc",y>10);if(tb)tb.hidden=y<700;var he=$(".hero");if(he&&!rm){var hp=Math.min(1,y/innerHeight);$$(".bg",he).forEach(function(b){b.style.scale=1+hp*.22});var hi=$(".heroin",he);if(hi){hi.style.opacity=Math.max(0,1-hp*1.15);hi.style.translate="0 "+(-hp*50)+"px"}}if(!rm)orbs.forEach(function(o){o.style.transform="translate3d(0,"+(y*o.dataset.p)+"px,0)"});tk=false}
addEventListener("scroll",function(){if(!tk){tk=true;requestAnimationFrame(onS)}},{passive:true});onS();
if(fine&&!rm){
var g=$("#glow");addEventListener("pointermove",function(e){g.style.setProperty("--x",e.clientX+"px");g.style.setProperty("--y",e.clientY+"px");g.style.opacity=1});
$$(".mag").forEach(function(b){b.addEventListener("pointermove",function(e){var r=b.getBoundingClientRect();b.style.transform="translate("+((e.clientX-r.left-r.width/2)*.2)+"px,"+((e.clientY-r.top-r.height/2)*.3)+"px)"});b.addEventListener("pointerleave",function(){b.style.transform=""})});
$$(".tl").forEach(function(c){c.addEventListener("pointermove",function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform="perspective(900px) rotateY("+(x*5)+"deg) rotateX("+(-y*5)+"deg)"});c.addEventListener("pointerleave",function(){c.style.transform=""})});
var hero=$(".hero"),th=$("#tilt");if(hero&&th){hero.addEventListener("pointermove",function(e){th.style.transform="perspective(1000px) rotateY("+((e.clientX/innerWidth-.5)*6)+"deg) rotateX("+(-(e.clientY/innerHeight-.5)*6)+"deg)"});hero.addEventListener("pointerleave",function(){th.style.transform=""})}}
var fm=$("#enquiry");
if(fm){
var ci=$("#in"),co=$("#out"),today=new Date().toISOString().slice(0,10);ci.min=today;co.min=today;
var nts=function(){var a=ci.value,b=co.value,n=$("#nights");if(a&&b&&b>a){var d=Math.round((new Date(b)-new Date(a))/864e5);n.textContent=d+(d===1?" night":" nights")}else n.textContent=""};
ci.addEventListener("change",function(){co.min=ci.value||today;nts()});co.addEventListener("change",nts);
fm.addEventListener("submit",function(e){e.preventDefault();var d=new FormData(fm),er=$("#err"),n=(d.get("name")||"").toString().trim();
if(!n){er.textContent="Please enter your name.";$("#name").focus();return}
if(!d.get("in")||!d.get("out")){er.textContent="Please choose your check-in and check-out dates.";return}
if(d.get("out")<=d.get("in")){er.textContent="Check-out must be after check-in.";co.focus();return}
er.textContent="";
var m="Hello Pleasant Comfort, I’d like to book.\nName: "+n+"\nRoom: "+d.get("room")+"\nCheck-in: "+d.get("in")+"\nCheck-out: "+d.get("out")+"\nGuests: "+d.get("guests");
var note=(d.get("note")||"").toString().trim();if(note)m+="\nNote: "+note;
$("#st").textContent="Opening WhatsApp…";toast("Opening WhatsApp…");window.open(wa(m),"_blank","noopener")})}
var lb=$("#lb");
if(lb){var li=$("img",lb),lc=$("p",lb);
var openLb=function(i){li.src=i.currentSrc||i.src;li.alt=i.alt;lc.textContent=i.alt;lb.showModal()};
$$("img.z").forEach(function(i){i.tabIndex=0;i.setAttribute("role","button");i.addEventListener("click",function(){openLb(i)});i.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();openLb(i)}})});
$(".lbx",lb).addEventListener("click",function(){lb.close()});
lb.addEventListener("click",function(e){if(e.target===lb)lb.close()})}
var rs=$("#room"),rp=$("#rp");
if(rs&&rp){var RP={"Budget Single Room":["teal","Bed with teal and black print cover and net by the window"],"Budget Double Room":["double","White-linen double bed with wooden headboard"],"Family Room":["colour","Bright room with blue walls and a patterned bed cover"],"Not sure yet":["check","Bed with check-pattern cover and white pillows"]};
rs.addEventListener("change",function(){var r=RP[rs.value];rp.src="assets/img/"+r[0]+".jpg";rp.alt=r[1]+" at Pleasant Comfort Guest House, Kimana";$("#rpc").textContent=rs.value})}

$$("[data-count]").forEach(function(el){var n=+el.dataset.count;if(rm)return;el.textContent="0";var c=new IntersectionObserver(function(es){if(es[0].isIntersecting){c.disconnect();var t0=performance.now();(function st(t){var p=Math.min((t-t0)/1200,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(st)})(t0)}});c.observe(el)});
var ws=$("[data-words]");
if(ws){var wd=ws.textContent.trim().split(/\s+/);var full=ws.textContent.trim();ws.innerHTML='<span class="sr">'+full+"</span>"+wd.map(function(w){return'<span aria-hidden="true">'+w+" </span>"}).join("");var sp=$$("span[aria-hidden]",ws);
var upd=function(){var r=ws.getBoundingClientRect(),p=(innerHeight*.85-r.top)/(innerHeight*.5+r.height);p=Math.max(0,Math.min(1,p));var k=rm?sp.length:Math.round(p*sp.length);sp.forEach(function(s,i){s.classList.toggle("on",i<k)})};
addEventListener("scroll",upd,{passive:true});addEventListener("resize",upd);upd()}
if(fine&&!rm){var ring=document.createElement("div");ring.className="ring";ring.setAttribute("aria-hidden","true");document.body.appendChild(ring);var rx=0,ry=0,tx=0,ty=0;
addEventListener("pointermove",function(e){tx=e.clientX;ty=e.clientY;ring.style.opacity=1;var z=e.target.closest&&e.target.closest("img.z,.pn");ring.classList.toggle("big",!!z);ring.textContent=z?"View":""});
(function lp(){rx+=(tx-rx)*.2;ry+=(ty-ry)*.2;ring.style.transform="translate("+(rx-ring.offsetWidth/2)+"px,"+(ry-ring.offsetHeight/2)+"px)";requestAnimationFrame(lp)})()}

$$(".btn").forEach(function(b){if(b.children.length)return;var t=b.textContent;b.innerHTML='<span class="rl"><span>'+t+'</span><span aria-hidden="true">'+t+"</span></span>"});
var tg=$(".theme");
if(tg){var cur=function(){return document.documentElement.dataset.theme||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light")};var sy=function(){tg.setAttribute("aria-pressed",cur()==="dark")};sy();
tg.addEventListener("click",function(){var n=cur()==="dark"?"light":"dark";document.documentElement.dataset.theme=n;try{localStorage.setItem("pc-theme",n)}catch(e){}sy();toast(n==="dark"?"Dark theme":"Light theme")})}
var cp=$("#copy");
if(cp){cp.addEventListener("click",function(){var ok=function(){toast("Number copied: 0725 153 212")},no=function(){toast("Number: 0725 153 212")};try{navigator.clipboard.writeText("+254725153212").then(ok,no)}catch(e){no()}})}
$$("[data-flip]").forEach(function(el){var fin=el.textContent;if(rm)return;var f=new IntersectionObserver(function(es){if(es[0].isIntersecting){f.disconnect();var n=0,t=setInterval(function(){n++;var o="";for(var i=0;i<fin.length;i++)o+=(fin[i]===":"||n>8+i*4)?fin[i]:Math.floor(Math.random()*10);el.textContent=o;if(n>8+fin.length*4){el.textContent=fin;clearInterval(t)}},50)}});f.observe(el)});
if(introOn){var iv=document.createElement("div");iv.className="intro";iv.setAttribute("aria-hidden","true");iv.innerHTML="<span>Pleasant Comfort</span>";document.body.appendChild(iv);try{sessionStorage.setItem("pc-intro","1")}catch(e){}requestAnimationFrame(function(){requestAnimationFrame(function(){iv.classList.add("go")})});setTimeout(function(){iv.remove()},2000)}
var hs=$("#hs");
if(hs){var trk=$(".hs-track",hs),pin=false;
var setup=function(){pin=matchMedia("(min-width:900px) and (hover:hover)").matches&&!rm;hs.classList.toggle("pin",pin);if(pin){var d=trk.scrollWidth-innerWidth+220;hs.style.height=(innerHeight+Math.max(d,0))+"px"}else{hs.style.height="";trk.style.transform=""}};
var mv=function(){if(!pin)return;var r=hs.getBoundingClientRect(),d=trk.scrollWidth-innerWidth+220,p=Math.max(0,Math.min(1,-r.top/Math.max(1,hs.offsetHeight-innerHeight)));trk.style.transform="translateX("+(-p*d)+"px)"};
setup();addEventListener("load",function(){setup();mv()});addEventListener("resize",function(){setup();mv()});addEventListener("scroll",mv,{passive:true})}
var hr=$(".hero");
if(hr&&fine&&!rm&&matchMedia("(min-width:900px)").matches){
hr.classList.add("fx");var bg=$(".bg",hr),rv=bg.cloneNode(false);rv.classList.add("rev");rv.alt="";rv.removeAttribute("fetchpriority");rv.setAttribute("aria-hidden","true");rv.loading="eager";bg.after(rv);
var tr2=document.createElement("div");tr2.className="trail";tr2.setAttribute("aria-hidden","true");hr.insertBefore(tr2,$(".shade",hr).nextSibling);
var names=["double","teal","colour","check","walkway","bath","basin"],ni=0,lx=-999,ly=-999;
hr.addEventListener("pointermove",function(e){var b=hr.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;hr.style.setProperty("--mx",x+"px");hr.style.setProperty("--my",y+"px");rv.style.setProperty("--mx",x+"px");rv.style.setProperty("--my",y+"px");
if(Math.hypot(x-lx,y-ly)>110){lx=x;ly=y;var im=document.createElement("img");im.src="assets/img/"+names[ni++%names.length]+".jpg";im.alt="";im.style.left=x+"px";im.style.top=y+"px";im.style.setProperty("--r",(Math.random()*14-7)+"deg");tr2.appendChild(im);setTimeout(function(){im.remove()},1250);while(tr2.children.length>9)tr2.firstChild.remove()}});
hr.addEventListener("pointerleave",function(){rv.style.setProperty("--mx","-999px")})}

/* v6 */
var ft=$("footer"),mn=$("main");
if(ft&&mn&&fine&&!rm){var rf=function(){document.body.classList.add("rf");var h=ft.offsetHeight;if(!matchMedia("(min-width:900px)").matches||h>=innerHeight*.7){document.body.classList.remove("rf");mn.style.marginBottom=""}else mn.style.marginBottom=h+"px"};
rf();addEventListener("resize",rf);addEventListener("load",rf)}
$$(".chip[data-q]").forEach(function(c){c.href=wa(c.dataset.q);c.target="_blank";c.rel="noopener";c.addEventListener("click",function(){toast("Opening WhatsApp…")})});
var c3=$(".c3d");
if(c3){var ss=$$(".c3-s",c3),n3=ss.length,k3=0,cn=$(".c3-n",c3);
var rend=function(){ss.forEach(function(s,i){var o=i-k3;if(o>n3/2)o-=n3;if(o<-n3/2)o+=n3;var a=Math.abs(o),im=$("img",s);s.style.setProperty("--o",o);s.style.setProperty("--a",a);s.classList.toggle("on",o===0);s.setAttribute("aria-hidden",o!==0?"true":"false");im.tabIndex=o===0?0:-1;im.setAttribute("role",o===0?"button":"presentation")});
cn.textContent=(k3+1)+" of "+n3+": "+$("figcaption",ss[k3]).textContent};
var go3=function(d){k3=(k3+d+n3)%n3;rend()};
$$(".c3-b",c3).forEach(function(b){b.addEventListener("click",function(){go3(+b.dataset.d)})});
ss.forEach(function(s,i){var im=$("img",s);s.addEventListener("click",function(){if(i!==k3){k3=i;rend()}else if(lb)openLb(im)});im.addEventListener("keydown",function(e){if(i===k3&&(e.key==="Enter"||e.key===" ")){e.preventDefault();if(lb)openLb(im)}})});
c3.addEventListener("keydown",function(e){if(e.key==="ArrowLeft"){go3(-1)}else if(e.key==="ArrowRight"){go3(1)}});
var sx=null,stg=$(".c3-stage",c3);stg.addEventListener("pointerdown",function(e){sx=e.clientX});
stg.addEventListener("pointerup",function(e){if(sx===null)return;var dx=e.clientX-sx;sx=null;if(Math.abs(dx)>45)go3(dx<0?1:-1)});stg.addEventListener("pointercancel",function(){sx=null});
rend()}
var vh=$(".hero"),vb=vh&&$(".bg:not(.rev)",vh);
if(vh&&vb){var SL=[["double","Bright double bed","White-linen double bed with wooden headboard at Pleasant Comfort Accommodation, Kimana, Kenya","center"],["teal","Teal-print single room","Bed with teal and black print cover, white pillows and net by the window, Pleasant Comfort Accommodation, Kimana","center"],["colour","Blue-walled family room","Bright room with blue walls and a patterned bed cover at Pleasant Comfort Accommodation, Kimana","center"],["walkway","The pink walkway","Pink railed upper-floor walkway of Pleasant Comfort Accommodation, Kimana, Kenya","50% 35%"]];
var vr=$(".rev",vh),xf=vb.cloneNode(false);xf.className="bg xf";xf.alt="";xf.removeAttribute("fetchpriority");xf.setAttribute("aria-hidden","true");xf.loading="lazy";vb.before(xf);
var D=6000,cur=0,el=0,paused=rm,vis=true,lt=0,busy=false;
var ch=document.createElement("div");ch.className="chap";ch.setAttribute("role","group");ch.setAttribute("aria-label","Hero photo chapters");
var fills=[];SL.forEach(function(s,i){var b=document.createElement("button");b.type="button";b.className="c";b.setAttribute("aria-label","Show photo "+(i+1)+" of "+SL.length+": "+s[1]);b.innerHTML="<i><span></span></i>";fills.push($("span",b));b.addEventListener("click",function(){show(i)});ch.appendChild(b)});
var pb=document.createElement("button");pb.type="button";pb.className="cp";ch.appendChild(pb);
var spf=function(){pb.textContent=paused?"▶":"❚❚";pb.setAttribute("aria-label",paused?"Play photo slideshow":"Pause photo slideshow")};spf();
pb.addEventListener("click",function(){paused=!paused;spf()});vh.appendChild(ch);
var paint=function(){fills.forEach(function(f,i){f.style.transform="scaleX("+(i<cur?1:i===cur?Math.min(1,el/D):0)+")"});$$(".c",ch).forEach(function(b,i){if(i===cur)b.setAttribute("aria-current","true");else b.removeAttribute("aria-current")})};paint();
var show=function(i){if(busy||i===cur){el=0;paint();return}busy=true;var s=SL[i],src="assets/img/"+s[0]+".jpg",pre=new Image();
var done=function(){xf.src=src;xf.style.objectPosition=s[3];if(!rm){vb.style.opacity=0;if(vr)vr.style.opacity=0}
setTimeout(function(){vb.style.transition=vr&&(vr.style.transition="none")||"none";vb.src=src;vb.alt=s[2];vb.style.objectPosition=s[3];if(vr){vr.src=src;vr.style.objectPosition=s[3]}vb.style.opacity="";if(vr)vr.style.opacity="";void vb.offsetWidth;vb.style.transition="";if(vr)vr.style.transition="";cur=i;el=0;busy=false;paint()},rm?0:950)};
pre.onload=done;pre.onerror=function(){busy=false;cur=i;el=0;paint()};pre.src=src};
new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(vh);
var started=false,tick=function(t){var dt=t-lt;lt=t;if(started&&!paused&&vis&&!document.hidden&&!busy&&dt<250){el+=dt;if(el>=D)show((cur+1)%SL.length);else paint()}requestAnimationFrame(tick)};
requestAnimationFrame(function(t){lt=t;tick(t)});
var begin=function(){setTimeout(function(){started=true},introOn?2600:1200)};
if(document.readyState==="complete")begin();else addEventListener("load",begin)}
})();
