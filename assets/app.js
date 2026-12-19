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
var h=$("#h1");
if(h&&!rm){var txt=h.textContent,f=0,t=setInterval(function(){f++;var n=Math.floor(f/2),o="";for(var i=0;i<txt.length;i++)o+=(i<n||" .’".indexOf(txt[i])>-1)?txt[i]:"abcdefghijklmnopqrstuvwxyz"[Math.floor(Math.random()*26)];h.textContent=o;if(n>=txt.length){h.textContent=txt;clearInterval(t)}},38)}
var pn=$$(".pn");
pn.forEach(function(p){function go(){pn.forEach(function(q){q.classList.toggle("on",q===p);q.setAttribute("aria-expanded",q===p)})}p.addEventListener("click",go);if(fine)p.addEventListener("mouseenter",go)});
var tb=$("#top-btn");if(tb){tb.addEventListener("click",function(){scrollTo({top:0,behavior:rm?"auto":"smooth"})})}
setTimeout(function(){$$(".rv:not(.in)").forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0){e.classList.add("in");io.unobserve(e)}})},1200);
var bar=$("#bar"),hd=$("header"),orbs=$$(".orb"),tk=false;
function onS(){var y=scrollY,m=document.documentElement.scrollHeight-innerHeight;bar.style.transform="scaleX("+(m>0?y/m:0)+")";hd.classList.toggle("sc",y>10);if(tb)tb.hidden=y<700;if(!rm)orbs.forEach(function(o){o.style.transform="translate3d(0,"+(y*o.dataset.p)+"px,0)"});tk=false}
addEventListener("scroll",function(){if(!tk){tk=true;requestAnimationFrame(onS)}},{passive:true});onS();
if(fine&&!rm){
var g=$("#glow");addEventListener("pointermove",function(e){g.style.setProperty("--x",e.clientX+"px");g.style.setProperty("--y",e.clientY+"px");g.style.opacity=1});
$$(".mag").forEach(function(b){b.addEventListener("pointermove",function(e){var r=b.getBoundingClientRect();b.style.transform="translate("+((e.clientX-r.left-r.width/2)*.2)+"px,"+((e.clientY-r.top-r.height/2)*.3)+"px)"});b.addEventListener("pointerleave",function(){b.style.transform=""})});
$$(".tl").forEach(function(c){c.addEventListener("pointermove",function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform="perspective(900px) rotateY("+(x*5)+"deg) rotateX("+(-y*5)+"deg)"});c.addEventListener("pointerleave",function(){c.style.transform=""})});
var hero=$(".hero"),th=$("#tilt");if(hero&&th){hero.addEventListener("pointermove",function(e){th.style.transform="perspective(1000px) rotateY("+((e.clientX/innerWidth-.5)*6)+"deg) rotateX("+(-(e.clientY/innerHeight-.5)*6)+"deg)"});hero.addEventListener("pointerleave",function(){th.style.transform=""})}}
var fm=$("#enquiry");
if(fm){
var ci=$("#in"),co=$("#out"),today=new Date().toISOString().slice(0,10);ci.min=today;co.min=today;
ci.addEventListener("change",function(){co.min=ci.value||today});
fm.addEventListener("submit",function(e){e.preventDefault();var d=new FormData(fm),er=$("#err"),n=(d.get("name")||"").toString().trim();
if(!n){er.textContent="Please enter your name.";$("#name").focus();return}
if(!d.get("in")||!d.get("out")){er.textContent="Please choose your check-in and check-out dates.";return}
if(d.get("out")<=d.get("in")){er.textContent="Check-out must be after check-in.";co.focus();return}
er.textContent="";
var m="Hello Pleasant Comfort, I’d like to book.\nName: "+n+"\nRoom: "+d.get("room")+"\nCheck-in: "+d.get("in")+"\nCheck-out: "+d.get("out")+"\nGuests: "+d.get("guests");
var note=(d.get("note")||"").toString().trim();if(note)m+="\nNote: "+note;
$("#st").textContent="Opening WhatsApp…";window.open(wa(m),"_blank","noopener")})}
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
})();
