(function(){
"use strict";
document.documentElement.classList.add("js");
var WA="254725153212"; /* guest house WhatsApp number, digits only, with country code */
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var rm=matchMedia("(prefers-reduced-motion:reduce)").matches,fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
function wa(m){return"https://wa.me/"+WA+"?text="+encodeURIComponent(m)}
$$("[data-wa]").forEach(function(a){a.href=wa("Hello Pleasant Comfort, I’d like to book a room.");a.target="_blank";a.rel="noopener"});
var nav=$("nav"),mb=$(".menu");
if(mb){mb.addEventListener("click",function(){var o=nav.classList.toggle("open");mb.setAttribute("aria-expanded",o);mb.textContent=tr(o?"Close":"Menu")});
$$("nav a").forEach(function(a){a.addEventListener("click",function(){nav.classList.remove("open");mb.setAttribute("aria-expanded","false");mb.textContent=tr("Menu")})});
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
addEventListener("pointermove",function(e){tx=e.clientX;ty=e.clientY;ring.style.opacity=1;var z=e.target.closest&&e.target.closest("img.z,.pn,.c3-s.on img");ring.classList.toggle("big",!!z);ring.textContent=z?tr("View"):""});
(function lp(){rx+=(tx-rx)*.2;ry+=(ty-ry)*.2;ring.style.transform="translate("+(rx-ring.offsetWidth/2)+"px,"+(ry-ring.offsetHeight/2)+"px)";requestAnimationFrame(lp)})()}

$$(".btn").forEach(function(b){if(b.children.length)return;var t=b.textContent;b.innerHTML='<span class="rl"><span>'+t+'</span><span aria-hidden="true">'+t+"</span></span>"});
var tg=$(".theme");
if(tg){var thCur=function(){return document.documentElement.dataset.theme||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light")};var thSy=function(){tg.setAttribute("aria-pressed",thCur()==="dark")};thSy();
tg.addEventListener("click",function(){var n=thCur()==="dark"?"light":"dark";document.documentElement.dataset.theme=n;try{localStorage.setItem("pc-theme",n)}catch(e){}thSy();toast(n==="dark"?"Dark theme":"Light theme")})}
var cp=$("#copy");
if(cp){cp.addEventListener("click",function(){var ok=function(){toast("Number copied: 0725 153 212")},no=function(){toast("Number: 0725 153 212")};try{navigator.clipboard.writeText("+254725153212").then(ok,no)}catch(e){no()}})}
$$("[data-flip]").forEach(function(el){var fin=el.textContent;if(rm||el.hasAttribute("data-sf"))return;var f=new IntersectionObserver(function(es){if(es[0].isIntersecting){f.disconnect();var n=0,t=setInterval(function(){n++;var o="";for(var i=0;i<fin.length;i++)o+=(fin[i]===":"||n>8+i*4)?fin[i]:Math.floor(Math.random()*10);el.textContent=o;if(n>8+fin.length*4){el.textContent=fin;clearInterval(t)}},50)}});f.observe(el)});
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
cn.textContent=tr((k3+1)+" of "+n3+": "+$("figcaption",ss[k3]).textContent)};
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
var spf=function(){pb.textContent=paused?"▶":"❚❚";pb.setAttribute("aria-label",tr(paused?"Play photo slideshow":"Pause photo slideshow"))};spf();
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

/* v7 Swahili / English */
var SW={"Skip to content": "Ruka hadi maudhui", "Home": "Nyumbani", "Rooms": "Vyumba", "Guest info": "Taarifa za wageni", "Book": "Weka nafasi", "Book on WhatsApp": "Weka nafasi kwa WhatsApp", "Menu": "Menyu", "Close": "Funga", "Privacy": "Faragha", "Call or WhatsApp": "Piga simu au WhatsApp", "Check-in from 14:00": "Kuingia kuanzia 14:00", "Check-out by 12:00": "Kutoka kabla ya 12:00", "Kimana, Kajiado County, Kenya": "Kimana, Kaunti ya Kajiado, Kenya", "Page not found.": "Ukurasa haujapatikana.", "That page does not exist. Head back home or see the rooms.": "Ukurasa huo haupo. Rudi nyumbani au tazama vyumba.", "Send your dates.": "Tutumie tarehe zako.", "Fill this in and we will open WhatsApp with your message ready to send.": "Jaza fomu hii nasi tutafungua WhatsApp ikiwa na ujumbe wako tayari kutumwa.", "Just have a question? Tap one and WhatsApp opens with it ready to send.": "Una swali tu? Gusa moja na WhatsApp itafunguka ikiwa na swali tayari kutumwa.", "What are your rates?": "Bei zenu ni gani?", "Free this weekend?": "Mna nafasi wikendi hii?", "Airport pick-up": "Kuchukuliwa uwanja wa ndege", "Family room": "Chumba cha familia", "Family Room": "Chumba cha Familia", "Parking": "Maegesho", "Name": "Jina", "Check-in": "Kuingia", "Check-out": "Kutoka", "Room": "Chumba", "Budget Single Room": "Chumba cha Mtu Mmoja (bei nafuu)", "Budget Double Room": "Chumba cha Watu Wawili (bei nafuu)", "Not sure yet": "Sijui bado", "Guests": "Wageni", "Anything else? (optional)": "Kuna kingine? (si lazima)", "Send on WhatsApp": "Tuma kwa WhatsApp", "Check-in from 14:00 · Check-out by 12:00": "Kuingia kuanzia 14:00 · Kutoka kabla ya 12:00", "Copy WhatsApp number": "Nakili nambari ya WhatsApp", "Find us": "Tupate", "Pleasant Comfort Accommodation, Kimana. A pink building with a prominent sign. Plus code 6G2P+4X Kimana.": "Pleasant Comfort Accommodation, Kimana. Jengo la rangi ya waridi lenye ubao mkubwa wa jina. Plus code 6G2P+4X Kimana.", "Open in Google Maps": "Fungua kwenye Google Maps", "Bed & Breakfast · Kimana": "Malazi na Kifungua Kinywa · Kimana", "Air-conditioned rooms with balconies and mountain views, free WiFi and secure parking. Ask, choose and book in one WhatsApp chat.": "Vyumba vyenye kiyoyozi na roshani, mandhari ya milima, WiFi bila malipo na maegesho salama. Uliza, chagua na weka nafasi kwa mazungumzo moja ya WhatsApp.", "See the rooms": "Tazama vyumba", "rooms": "vyumba", "km to Amboseli National Park": "km hadi Hifadhi ya Taifa ya Amboseli", "check-in from": "kuingia kuanzia", "check-out by": "kutoka kabla ya", "Your stay": "Makazi yako", "Tap a panel to explore.": "Gusa kisanduku kuchunguza.", "Facilities": "Huduma", "The building": "Jengo", "Take a look around": "Tazama kwa ndani", "Bright double bed": "Kitanda cha watu wawili chenye mwanga", "Blue-walled room": "Chumba chenye kuta za buluu", "Check-pattern bed": "Kitanda chenye mchoro wa mraba", "Tiled washbasin": "Sinki lenye vigae", "Why guests like it here": "Kwa nini wageni wanapenda hapa", "Comfort in every room": "Starehe katika kila chumba", "Air conditioning, a private bathroom with bath or shower, a balcony and mountain views. Free toiletries and bathrobes are provided.": "Kiyoyozi, bafu la kibinafsi lenye beseni au bafu la kuoga, roshani na mandhari ya milima. Vifaa vya usafi na majoho ya kuogea vinatolewa bila malipo.", "Easy and secure": "Rahisi na salama", "Free WiFi, parking on the first floor behind iron gates, and a first aid kit on site. The building is pink with a prominent sign, easy to spot.": "WiFi bila malipo, maegesho ghorofa ya kwanza nyuma ya lango la chuma, na kisanduku cha huduma ya kwanza papo hapo. Jengo ni la rangi ya waridi lenye ubao mkubwa wa jina, rahisi kuliona.", "Book directly": "Weka nafasi moja kwa moja", "Message the guest house on WhatsApp for dates, rates and airport pick-up. No forms, no booking fees.": "Tuma ujumbe kwa nyumba ya wageni kupitia WhatsApp kuhusu tarehe, bei na kuchukuliwa uwanja wa ndege. Hakuna fomu, hakuna ada ya kuweka nafasi.", "Check-in and out": "Kuingia na kutoka", "Check-in from 14:00. Check-out by 12:00.": "Kuingia kuanzia 14:00. Kutoka kabla ya 12:00.", "Near Amboseli": "Karibu na Amboseli", "About 43 km from Amboseli National Park, in Kimana town.": "Takriban km 43 kutoka Hifadhi ya Taifa ya Amboseli, katika mji wa Kimana.", "Ready when you are.": "Tuko tayari ukiwa tayari.", "Send your dates on WhatsApp and we will confirm availability and rates.": "Tuma tarehe zako kwa WhatsApp nasi tutathibitisha upatikanaji na bei.", "Before you arrive.": "Kabla ya kufika.", "The practical details, in one place.": "Maelezo muhimu, mahali pamoja.", "Free WiFi": "WiFi bila malipo", "Air conditioning": "Kiyoyozi", "Free parking, first floor, iron gates": "Maegesho bila malipo, ghorofa ya kwanza, lango la chuma", "Non-smoking rooms": "Vyumba visivyoruhusu uvutaji sigara", "Family rooms": "Vyumba vya familia", "First aid kit": "Kisanduku cha huduma ya kwanza", "Cashless payment accepted": "Malipo bila pesa taslimu yanakubaliwa", "Times and location": "Muda na mahali", "From 14:00": "Kuanzia 14:00", "By 12:00": "Kabla ya 12:00", "Town": "Mji", "Kimana, Kajiado County": "Kimana, Kaunti ya Kajiado", "Amboseli NP": "Hifadhi ya Amboseli", "About 43 km": "Takriban km 43", "Questions": "Maswali", "How do I book?": "Ninawekaje nafasi?", "Use the": "Tumia", "Book page": "ukurasa wa Kuweka nafasi", "or the WhatsApp button. Send your dates and number of guests and we will confirm.": "au kitufe cha WhatsApp. Tuma tarehe zako na idadi ya wageni nasi tutathibitisha.", "Is there parking?": "Kuna maegesho?", "Yes, free parking on the first floor, behind iron gates.": "Ndiyo, maegesho bila malipo ghorofa ya kwanza, nyuma ya lango la chuma.", "Can you arrange airport pick-up?": "Mnaweza kupanga kuchukuliwa uwanja wa ndege?", "Airport pick-up is available for an extra charge. Ask when you book.": "Huduma ya kuchukuliwa uwanja wa ndege ipo kwa malipo ya ziada. Uliza unapoweka nafasi.", "Is WiFi included?": "WiFi imejumuishwa?", "Yes, free WiFi is available.": "Ndiyo, WiFi bila malipo ipo.", "How do I find you?": "Nitawapataje?", "Look for the pink building with a prominent sign in Kimana, plus code 6G2P+4X Kimana.": "Tafuta jengo la rangi ya waridi lenye ubao mkubwa wa jina Kimana, plus code 6G2P+4X Kimana.", "Book or ask for directions": "Weka nafasi au uliza maelekezo", "Privacy.": "Faragha.", "What this website does and does not do with your information.": "Tovuti hii inafanya nini na haifanyi nini na taarifa zako.", "What we collect": "Tunachokusanya", "This website has no accounts, no analytics and no advertising trackers, and it sets no cookies of its own. It does not send what you type anywhere. It saves only your light or dark theme choice, your language choice and a note that you have seen the intro, in your own browser.": "Tovuti hii haina akaunti, uchanganuzi wala vifuatiliaji vya matangazo, na haiweki vidakuzi vyake. Haitumi popote unachoandika. Inahifadhi tu chaguo lako la mandhari ya mwanga au giza, chaguo la lugha, na kumbukumbu kwamba umeona utangulizi, ndani ya kivinjari chako.", "The booking form": "Fomu ya kuweka nafasi", "When you use the form on the Book page, your name, dates, room choice and message are put into a WhatsApp message on your own device. Nothing is sent until you press send in WhatsApp. WhatsApp then handles that message under its own privacy policy.": "Unapotumia fomu kwenye ukurasa wa Kuweka nafasi, jina lako, tarehe, chaguo la chumba na ujumbe huwekwa kwenye ujumbe wa WhatsApp kwenye kifaa chako. Hakuna kinachotumwa hadi ubonyeze tuma kwenye WhatsApp. WhatsApp kisha hushughulikia ujumbe huo kwa sera yake ya faragha.", "Maps": "Ramani", "The map on the Guest info and Book pages is provided by Google and may set cookies or collect data when it loads. You can use the plain Google Maps link instead.": "Ramani kwenye kurasa za Taarifa za wageni na Kuweka nafasi inatolewa na Google na inaweza kuweka vidakuzi au kukusanya data inapopakiwa. Unaweza kutumia kiungo cha kawaida cha Google Maps badala yake.", "Contact": "Mawasiliano", "Questions about your information: call or WhatsApp": "Maswali kuhusu taarifa zako: piga simu au WhatsApp", "or": "au", "Pick your room.": "Chagua chumba chako.", "Ten rooms, from budget singles to family rooms. Message us for rates on your dates.": "Vyumba kumi, kuanzia vya mtu mmoja vya bei nafuu hadi vya familia. Tutumie ujumbe kujua bei za tarehe zako.", "One bed. A simple, comfortable base for one guest.": "Kitanda kimoja. Mahali rahisi na pa starehe kwa mgeni mmoja.", "Private bathroom with bath and shower": "Bafu la kibinafsi lenye beseni na bafu la kuoga", "Free toiletries, bathrobes and slippers": "Vifaa vya usafi, majoho na slippers bila malipo", "Balcony with mountain views": "Roshani yenye mandhari ya milima", "A spacious air-conditioned double room.": "Chumba kipana cha watu wawili chenye kiyoyozi.", "Room for the whole family, with the same comforts.": "Nafasi ya familia nzima, na starehe zilezile.", "A look inside": "Mtazamo wa ndani", "Private bathroom": "Bafu la kibinafsi", "The pink walkway": "Njia ya waridi", "Tap any photo to enlarge it.": "Gusa picha yoyote kuikuza.", "Opening WhatsApp…": "Inafungua WhatsApp…", "Dark theme": "Mandhari ya giza", "Light theme": "Mandhari ya mwanga", "Number copied: 0725 153 212": "Nambari imenakiliwa: 0725 153 212", "Number: 0725 153 212": "Nambari: 0725 153 212", "Please enter your name.": "Tafadhali weka jina lako.", "Please choose your check-in and check-out dates.": "Tafadhali chagua tarehe za kuingia na kutoka.", "Check-out must be after check-in.": "Tarehe ya kutoka lazima iwe baada ya kuingia.", "Play photo slideshow": "Cheza onyesho la picha", "Pause photo slideshow": "Simamisha onyesho la picha"},LANG="en",H1EN="Where rest meets comfort.",H1SW="Mahali pumziko linapokutana na starehe.",WEN="Air-conditioned rooms. Free WiFi. Secure parking. One WhatsApp message to book.",WSW="Vyumba vyenye kiyoyozi. WiFi bila malipo. Maegesho salama. Ujumbe mmoja wa WhatsApp kuweka nafasi.";
function tr(s){if(LANG!=="sw")return s;var m=/^(\d+) of (\d+): (.*)$/.exec(s);if(m)return m[1]+" kati ya "+m[2]+": "+tr(m[3]);m=/^Page (\d+) of (\d+): (.*)$/.exec(s);if(m)return"Ukurasa "+m[1]+" kati ya "+m[2]+": "+tr(m[3]);m=/^(\d+) nights?$/.exec(s);if(m)return"Usiku "+m[1];return SW[s]||s}
$$("option").forEach(function(o){if(!o.hasAttribute("value"))o.value=o.textContent});
var tn=[];[$(".skip"),$("header"),$("main"),$("footer"),$(".dock")].forEach(function(r){if(!r)return;var w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode;return p.closest&&p.closest("script,style,[data-words],#h1")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}}),n;while(n=w.nextNode()){var k=n.nodeValue.trim();if(SW[k])tn.push([n,n.nodeValue,k])}});
var _toast=toast;toast=function(m){_toast(tr(m))};
if(fm){fm.addEventListener("submit",function(){var er=$("#err"),st=$("#st");if(er)er.textContent=tr(er.textContent);if(st)st.textContent=tr(st.textContent)});
var nt=$("#nights"),fx=function(){if(nt&&nt.textContent){var m=/\d+/.exec(nt.textContent);if(m)nt.textContent=tr(m[0]+(m[0]==="1"?" night":" nights"))}};$("#in").addEventListener("change",fx);$("#out").addEventListener("change",fx)}
if(rs){rs.addEventListener("change",function(){var r=$("#rpc");if(r)r.textContent=tr(rs.value)})}
var lbtn=null,thm=$(".theme");
function setLang(l,save){LANG=l;document.documentElement.lang=l;
tn.forEach(function(x){x[0].nodeValue=l==="sw"?x[1].replace(x[2],SW[x[2]]):x[1]});
var h1=$("#h1");if(h1){if(typeof t!=="undefined")clearInterval(t);h1.textContent=l==="sw"?H1SW:H1EN}
if(ws){var tx=l==="sw"?WSW:WEN;ws.innerHTML='<span class="sr">'+tx+"</span>"+tx.split(/\s+/).map(function(w){return'<span aria-hidden="true">'+w+" </span>"}).join("");sp=$$("span[aria-hidden]",ws);upd()}
var r=$("#rpc");if(r&&rs)r.textContent=tr(rs.value);
var n2=$("#nights");if(n2&&n2.textContent){var m=/\d+/.exec(n2.textContent);if(m)n2.textContent=tr(m[0]+(m[0]==="1"?" night":" nights"))}
if(mb)mb.textContent=tr(nav.classList.contains("open")?"Close":"Menu");var er=$("#err"),st=$("#st");if(er)er.textContent="";if(st)st.textContent="";
if(c3&&typeof rend==="function")rend();
if(typeof spf==="function")spf();
if(lbtn){lbtn.textContent=l==="sw"?"EN":"SW";lbtn.lang=l==="sw"?"en":"sw";lbtn.setAttribute("aria-label",l==="sw"?"Switch to English":"Badilisha kuwa Kiswahili (switch to Swahili)")}
if(save){try{localStorage.setItem("pc-lang",l)}catch(e){}}}
if(thm){lbtn=document.createElement("button");lbtn.type="button";lbtn.className="theme lang";thm.after(lbtn);lbtn.addEventListener("click",function(){setLang(LANG==="sw"?"en":"sw",true);toast(LANG==="sw"?"Kiswahili":"English")});}
var sl=null;try{sl=localStorage.getItem("pc-lang")}catch(e){}
if(sl!=="sw")sl="en"
setLang(sl,false);

/* v8 */
SW["View"]="Tazama";SW["Flashlight on. Press Esc to turn it off."]="Tochi imewashwa. Bonyeza Esc kuizima.";SW["Flashlight off."]="Tochi imezimwa.";
(function(){/* sunset scroll + pour scroll */
var root=document.documentElement,ST=[[255,184,140],[255,106,92],[200,0,72],[107,45,143]];
function col(p){var s=p*(ST.length-1),i=Math.min(ST.length-2,Math.floor(s)),f=s-i,a=ST[i],b=ST[i+1];return"rgb("+a.map(function(v,k){return Math.round(v+(b[k]-v)*f)}).join(",")+")"}
var fill=null;if(fine&&!rm&&matchMedia("(min-width:900px)").matches){var pr=document.createElement("div");pr.id="pour";pr.setAttribute("aria-hidden","true");pr.innerHTML="<i></i>";document.body.appendChild(pr);fill=pr.firstChild}
var tk=false;function up(){tk=false;var h=root.scrollHeight-innerHeight,p=h>0?Math.min(1,Math.max(0,scrollY/h)):0;root.style.setProperty("--sunset",col(p));if(fill)fill.style.transform="scaleY("+p+")"}
addEventListener("scroll",function(){if(!tk){tk=true;requestAnimationFrame(up)}},{passive:true});addEventListener("resize",up);up()})();
(function(){/* pond ripple */
function mk(h,x,y,i){var d=document.createElement("span");d.className="pond"+(h.classList.contains("cta")?" acc":"");d.style.left=x+"px";d.style.top=y+"px";d.style.animationDelay=(i*.2)+"s";h.appendChild(d);setTimeout(function(){d.remove()},2100)}
$$(".hero,.banner,.cta").forEach(function(h){h.addEventListener("pointerdown",function(e){if(rm)return;var r=h.getBoundingClientRect();for(var i=0;i<3;i++)mk(h,e.clientX-r.left,e.clientY-r.top,i)})})})();
(function(){/* silk page */
var cta=$(".cta");if(!cta)return;var cv=document.createElement("canvas");cv.className="silk";cv.setAttribute("aria-hidden","true");cta.prepend(cv);var cx=cv.getContext("2d");if(!cx)return;
var big=fine&&!rm&&matchMedia("(min-width:900px)").matches,sc=big?.5:.3,W=0,H=0,vis=false,c0="#c80048",n=0;
function size(){W=cv.width=Math.max(2,Math.round(cta.clientWidth*sc));H=cv.height=Math.max(2,Math.round(cta.clientHeight*sc))}
function draw(t){if(n++%40===0)c0=getComputedStyle(document.documentElement).getPropertyValue("--acc").trim()||c0;cx.clearRect(0,0,W,H);cx.strokeStyle=c0;cx.lineWidth=Math.max(1,1.6*sc*2);
for(var i=0;i<14;i++){cx.globalAlpha=.07+.12*(i%3)/2;cx.beginPath();for(var x=0;x<=W;x+=6){var y=H*(.12+.76*i/13)+Math.sin(x/sc*.0105+t*.0004+i*.5)*H*.07+Math.sin(x/sc*.0245-t*.0003+i)*H*.04;if(x)cx.lineTo(x,y);else cx.moveTo(x,y)}cx.stroke()}}
size();draw(0);addEventListener("resize",function(){size();draw(performance.now())});
if(big){new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(cta);(function lp(t){if(vis&&!document.hidden)draw(t);requestAnimationFrame(lp)})(0)}})();
(function(){/* flashlight mode */
if(!fine||!matchMedia("(min-width:900px)").matches)return;var host=$(".theme.lang")||$(".theme");if(!host)return;
var b=document.createElement("button");b.type="button";b.className="theme fl-b";b.textContent="🔦";b.setAttribute("aria-pressed","false");b.setAttribute("aria-label","Flashlight mode (Tochi)");host.after(b);
var ov=document.createElement("div");ov.id="fl";ov.setAttribute("aria-hidden","true");document.body.appendChild(ov);var on=false;
function set(v){on=v;root2.classList.toggle("fl",on);b.setAttribute("aria-pressed",on?"true":"false");toast(tr(on?"Flashlight on. Press Esc to turn it off.":"Flashlight off."))}
var root2=document.documentElement;b.addEventListener("click",function(){set(!on)});
addEventListener("keydown",function(e){if(e.key==="Escape"&&on)set(false)});
addEventListener("pointermove",function(e){if(on){ov.style.setProperty("--fx",e.clientX+"px");ov.style.setProperty("--fy",e.clientY+"px")}})})();
(function(){/* glass shatter on the 404 */
var ph=$(".page-hero");var ey=ph&&$(".eyebrow",ph);if(!ey||ey.textContent.trim()!=="404")return;
var el=document.createElement("div");el.className="glass404";el.setAttribute("aria-hidden","true");ey.before(el);
var C=5,R=3,pts=[],i,j;for(j=0;j<=R;j++){pts[j]=[];for(i=0;i<=C;i++){var jx=(i>0&&i<C)?(Math.random()-.5)*14:0,jy=(j>0&&j<R)?(Math.random()-.5)*18:0;pts[j][i]=[i/C*100+jx,j/R*100+jy]}}
var tris=[];for(j=0;j<R;j++)for(i=0;i<C;i++){var a=pts[j][i],b=pts[j][i+1],c=pts[j+1][i+1],d=pts[j+1][i];tris.push([a,b,c],[a,c,d])}
var shards=tris.map(function(t){var s=document.createElement("div");s.className="sh";s.innerHTML="<span>404</span>";s.style.clipPath="polygon("+t.map(function(p){return p[0]+"% "+p[1]+"%"}).join(",")+")";el.appendChild(s);return{e:s,cx:(t[0][0]+t[1][0]+t[2][0])/3,cy:(t[0][1]+t[1][1]+t[2][1])/3}});
var busy=false;function hit(px,py){if(busy||rm)return;busy=true;el.classList.add("gone");shards.forEach(function(s){var dx=s.cx-px,dy=s.cy-py,dist=Math.hypot(dx,dy*1.6);s.e.style.transitionDelay=(dist*6)+"ms";s.e.style.transform="translate("+(dx*1.4+(Math.random()-.5)*50)+"px,"+(190+Math.random()*190)+"px) rotate("+((Math.random()-.5)*80)+"deg)"});
setTimeout(function(){shards.forEach(function(s){s.e.style.transition="none";s.e.style.transitionDelay="0ms";s.e.style.transform=""});void el.offsetWidth;shards.forEach(function(s){s.e.style.transition=""});el.classList.remove("gone");busy=false},2600)}
el.addEventListener("pointerdown",function(e){var r=el.getBoundingClientRect();hit((e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100)});
if(!rm)setTimeout(function(){hit(50,50)},1400)})();

/* v9 mobile pass */
SW["Call us"]="Piga simu";SW["Directions"]="Maelekezo";SW["Share"]="Shiriki";SW["Save contact"]="Hifadhi mawasiliano";SW["Link copied"]="Kiungo kimenakiliwa";
(function(){
var nv=$("nav");if(!nv)return;
var box=document.createElement("div");box.className="mact";
var defs=[["a","Call us","tel:+254725153212"],["a","Directions","https://www.google.com/maps/search/?api=1&query=Pleasant+Comfort+Guest+House+Kimana"],["b","Save contact"]];
if(navigator.share||navigator.clipboard)defs.splice(2,0,["b","Share"]);
var labs=[];defs.forEach(function(d){var e=document.createElement(d[0]==="a"?"a":"button");if(d[0]==="a"){e.href=d[2];if(d[2].indexOf("http")===0){e.target="_blank";e.rel="noopener"}}else e.type="button";e.dataset.k=d[1];e.textContent=tr(d[1]);labs.push(e);box.appendChild(e);
if(d[1]==="Share")e.addEventListener("click",function(){var u=location.origin+location.pathname.replace(/[^\/]*$/,"");if(navigator.share)navigator.share({title:"Pleasant Comfort Accommodation, Kimana",text:"Rooms in Kimana. Book in one WhatsApp chat.",url:u}).catch(function(){});else navigator.clipboard.writeText(u).then(function(){toast("Link copied")})});
if(d[1]==="Save contact")e.addEventListener("click",function(){var v="BEGIN:VCARD\r\nVERSION:3.0\r\nFN:Pleasant Comfort Accommodation\r\nORG:Pleasant Comfort Accommodation\r\nTEL;TYPE=CELL:+254725153212\r\nTEL;TYPE=CELL:+254713052011\r\nADR;TYPE=WORK:;;Kimana;Kajiado County;;;Kenya\r\nURL:"+location.origin+"/\r\nEND:VCARD\r\n",a=document.createElement("a");a.href=URL.createObjectURL(new Blob([v],{type:"text/vcard"}));a.download="Pleasant-Comfort.vcf";document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)})});
var sh=document.createElement("div");sh.id="sheet";var KEYS=["Home","Rooms","Guest info","Book"];
$$("#nav>a").forEach(function(a,i){var l=a.cloneNode(true);l.textContent=tr(KEYS[i]||a.textContent);l.dataset.k=KEYS[i]||a.textContent;l.style.setProperty("--i",i);labs.push(l);sh.appendChild(l);l.addEventListener("click",function(){if(nv.classList.contains("open"))mb.click()})});
sh.appendChild(box);document.body.appendChild(sh);
var _sl=setLang;setLang=function(l,s){_sl(l,s);labs.forEach(function(e){e.textContent=tr(e.dataset.k)})};
function sync(){var o=nv.classList.contains("open");document.body.classList.toggle("mo",o);sh.classList.toggle("open",o)}
if(mb){mb.addEventListener("click",sync);$$("#nav>a").forEach(function(a){a.addEventListener("click",function(){setTimeout(sync,0)})})}
var buzz=function(){if(navigator.vibrate&&!rm)navigator.vibrate(8)};
document.addEventListener("pointerdown",function(e){if(e.pointerType==="touch"&&e.target.closest&&e.target.closest(".btn,.chip,.menu,.theme,.pn,.c3-b,.chap .c,.chap .cp"))buzz()},{passive:true});
var dk=$(".dock");if(dk&&window.IntersectionObserver){var seen=new Set(),io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)seen.add(e.target);else seen.delete(e.target)});dk.classList.toggle("away",seen.size>0)});[".cta","footer","#enquiry"].forEach(function(s){var el=$(s);if(el)io.observe(el)})}
var hh=$(".hero");if(hh&&typeof show==="function"){var x0=null,y0=0;hh.addEventListener("pointerdown",function(e){if(e.pointerType==="mouse")return;x0=e.clientX;y0=e.clientY});
hh.addEventListener("pointerup",function(e){if(x0===null)return;var dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6){buzz();show((cur+(dx<0?1:-1)+SL.length)%SL.length)}});hh.addEventListener("pointercancel",function(){x0=null})}
})();

/* v11 real book */
(function(){var o={"Your welcome booklet": "Kijitabu chako cha karibu", "Turn the pages. Everything you need before and during your stay.": "Geuza kurasa. Kila unachohitaji kabla na wakati wa kukaa kwako.", "Welcome": "Karibu", "Tap, swipe or use the arrow keys to turn the page.": "Gusa, telezesha au tumia vitufe vya mshale kugeuza ukurasa.", "Arriving": "Kufika", "In your room": "Chumbani mwako", "Around Kimana": "Karibu na Kimana", "Need anything?": "Unahitaji chochote?", "Previous page": "Ukurasa uliotangulia", "Next page": "Ukurasa unaofuata"};for(var k in o)SW[k]=o[k]})();
(function(){
var bk=$(".book");if(!bk)return;var lv=$(".leaves",bk),ls=$$(".leaf",lv),N=ls.length,cur=0,mq=matchMedia("(min-width:900px)");
bk.classList.add("on");
var inkOn=false,canF=!!(document.fonts&&document.fonts.load&&window.Promise),fpP=null;
function needFont(){return fpP||(fpP=Promise.race([document.fonts.load("500 1.4rem Caveat").catch(function(){}),new Promise(function(r){setTimeout(r,1300)})]))}
if(rm||!window.IntersectionObserver||!canF)bk.classList.add("noink");
else try{ls.forEach(function(l){var f=$(".face",l),h=$(".h3",f),wp=null;
if(h){wp=document.createElement("span");var w=document.createElement("span"),n=document.createElement("span");wp.className="wrp";w.className="wr";n.className="nib";n.setAttribute("aria-hidden","true");n.innerHTML="<i></i>";while(h.firstChild)w.appendChild(h.firstChild);wp.appendChild(w);wp.appendChild(n);h.appendChild(wp);wp._t=Math.max(.7,Math.min(1.6,.5+(w.textContent||"").length*.045))}
l._wp=wp;l._it=$$(".mono,.eyebrow,li,p,.btn,.pg",f).filter(function(e){return!e.closest(".pol")&&!e.closest(".h3")});l._it.forEach(function(e){e.classList.add("wi")});
l._h=h;var bc=$(".back figcaption",l);if(bc){bc.classList.add("wi");l._bc=bc}})}catch(err){bk.classList.add("noink")}
function inkWrite(l,delay){var t=0.7,wp=l._wp;if(wp){t=wp._t;var wr=$(".wr",wp);wp.style.setProperty("--t",t+"s");wp.style.setProperty("--dl",delay+"s");wp.style.setProperty("--w",wr.offsetWidth+"px")}
var k=0;l._it.forEach(function(e){var before=l._h&&(l._h.compareDocumentPosition(e)&2);var d=before?delay+k*.12:delay+t*.75+(k++)*.22;if(before)k++;e.style.setProperty("--dl",d+"s")});
l.classList.add("inked")}
function ink(i){if(bk.classList.contains("noink"))return;ls.forEach(function(x,k){x.classList.toggle("fast",!(k===i||k===i-1))});
var l=ls[i];needFont().then(function(){if(!l._w){l._w=1;inkWrite(l,i===0?.25:.5)}
var p=ls[i-1];if(p&&p._bc&&!p._wb){p._wb=1;p._bc.style.setProperty("--dl",".95s");p.classList.add("inkedb")}})}

var eL=document.createElement("span"),eR=document.createElement("span");eL.className="eg l";eR.className="eg r";eL.setAttribute("aria-hidden","true");eR.setAttribute("aria-hidden","true");lv.appendChild(eL);lv.appendChild(eR);
var ctl=document.createElement("div");ctl.className="bk-ctl";
var pv=document.createElement("button"),nx=document.createElement("button"),st=document.createElement("span");
pv.type=nx.type="button";pv.className=nx.className="c3-b";pv.textContent="←";nx.textContent="→";st.className="c3-n";st.setAttribute("role","status");st.setAttribute("aria-live","polite");
ctl.appendChild(pv);ctl.appendChild(st);ctl.appendChild(nx);bk.appendChild(ctl);
function size(){var m=0;ls.forEach(function(l){var f=$(".face",l),cs=getComputedStyle(f);m=Math.max(m,$(".fc",l).offsetHeight+parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom))});lv.style.height=Math.max(m,mq.matches?480:300)+"px"}
function render(){ls.forEach(function(l,i){l.classList.toggle("turned",i<cur);l.classList.toggle("cur",i===cur);if(i===cur){l.removeAttribute("inert");l.removeAttribute("aria-hidden")}else{l.setAttribute("inert","");l.setAttribute("aria-hidden","true")}});
lv.classList.toggle("open",cur>0);lv.style.setProperty("--kl",cur);lv.style.setProperty("--kr",N-1-cur);
st.textContent=tr("Page "+(cur+1)+" of "+N+": "+ls[cur].dataset.t);pv.disabled=cur===0;nx.disabled=cur===N-1;
pv.setAttribute("aria-label",tr("Previous page"));nx.setAttribute("aria-label",tr("Next page"));if(inkOn)ink(cur)}
function go(d){var n=cur+d;if(n<0||n>=N)return;cur=n;render()}
pv.addEventListener("click",function(){go(-1)});nx.addEventListener("click",function(){go(1)});
bk.addEventListener("keydown",function(e){if(e.key==="ArrowRight"){go(1)}else if(e.key==="ArrowLeft"){go(-1)}});
lv.style.touchAction="pan-y";
var dr=null,skip=false;
lv.addEventListener("pointerdown",function(e){if(e.button>0||(e.target.closest&&e.target.closest("a,button")))return;var r=lv.getBoundingClientRect();dr={x:e.clientX,y:e.clientY,w:r.width,right:e.clientX>r.left+r.width/2,m:false,dir:0,el:null,p:0}});
lv.addEventListener("pointermove",function(e){if(!dr)return;var dx=e.clientX-dr.x,dy=e.clientY-dr.y;
if(!dr.m){if(Math.abs(dx)<8)return;if(Math.abs(dy)>Math.abs(dx)){dr=null;return}
var sp=mq.matches,dir=dx<0?1:-1;if(sp&&((dir===1&&!dr.right)||(dir===-1&&dr.right))){dr=null;return}
if((dir===1&&cur>=N-1)||(dir===-1&&cur<=0)){dr=null;return}
dr.dir=dir;dr.el=dir===1?ls[cur]:ls[cur-1];dr.m=true;dr.el.style.transition="none";lv.classList.add("drag");try{lv.setPointerCapture(e.pointerId)}catch(_){}}
var span=mq.matches?dr.w/2*1.1:dr.w*.9,p=Math.max(0,Math.min(1,Math.abs(dx)/span));dr.p=p;
dr.el.style.transform="rotateY("+(dr.dir===1?-180*p:-180*(1-p))+"deg)"});
function end(){if(!dr)return;var d=dr;dr=null;if(!d.m)return;lv.classList.remove("drag");skip=true;setTimeout(function(){skip=false},80);var el=d.el;el.style.transition="";el.style.transform="";if(d.p>.28)go(d.dir);else render()}
lv.addEventListener("pointerup",end);lv.addEventListener("pointercancel",end);
lv.addEventListener("click",function(e){if(skip||!mq.matches||(e.target.closest&&e.target.closest("a,button")))return;var r=lv.getBoundingClientRect();go(e.clientX>r.left+r.width/2?1:-1)});
var _sl2=setLang;setLang=function(l,s){_sl2(l,s);size();render()};
size();render();if(canF&&window.IntersectionObserver&&!bk.classList.contains("noink")){var pre=new IntersectionObserver(function(es){if(es[0].isIntersecting){pre.disconnect();needFont().then(size)}},{rootMargin:"700px"});pre.observe(lv)}addEventListener("resize",size);addEventListener("load",size);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(size);
if(!rm&&window.IntersectionObserver){var once=new IntersectionObserver(function(es){if(es[0].isIntersecting){once.disconnect();inkOn=true;ink(cur);var c0=ls[0];if(cur===0){c0.classList.add("peek");setTimeout(function(){c0.classList.remove("peek")},1100)}}},{threshold:.6});once.observe(lv)}
})();
/* v13 award finish */
(function(){
var K13=[["Rest","Pumzika"],["Comfort","Starehe"],["Kimana","Kimana"],["Mountain views","Mandhari ya milima"],["Free WiFi","WiFi bila malipo"],["Secure parking","Maegesho salama"],["Amboseli","Amboseli"],["About 43 km, not to scale.","Takriban km 43, si kwa kipimo halisi."]];
K13.forEach(function(p){if(!SW[p[0]])SW[p[0]=="Rest"?"Rest":p[0]]=p[1]});
var ALT13={"Bed with check-pattern cover and white pillows at Pleasant Comfort Accommodation, Kimana": "Kitanda chenye shuka ya mistari ya mraba na mito myeupe, Pleasant Comfort Accommodation, Kimana", "Bed with teal and black print cover at Pleasant Comfort Accommodation, Kimana": "Kitanda chenye shuka ya michoro ya kijani-samawati na nyeusi, Pleasant Comfort Accommodation, Kimana", "Bed with teal and black print cover, white pillows and net by the window, Pleasant Comfort Accommodation, Kimana": "Kitanda chenye shuka ya michoro ya kijani-samawati na nyeusi, mito myeupe na chandarua karibu na dirisha, Pleasant Comfort Accommodation, Kimana", "Bright room with blue walls and a patterned bed cover at Pleasant Comfort Accommodation, Kimana": "Chumba angavu chenye kuta za buluu na shuka yenye michoro, Pleasant Comfort Accommodation, Kimana", "Clean private bathroom with toilet and red slippers at Pleasant Comfort Accommodation, Kimana": "Bafu safi la kujitegemea lenye choo na makubadhi mekundu, Pleasant Comfort Accommodation, Kimana", "Pink railed upper-floor walkway of Pleasant Comfort Accommodation, Kimana, Kenya": "Njia ya ghorofa ya juu yenye reli za waridi ya Pleasant Comfort Accommodation, Kimana, Kenya", "Tiled washbasin counter in a guest room at Pleasant Comfort Accommodation, Kimana": "Kaunta ya sinki la kunawia yenye vigae katika chumba cha wageni, Pleasant Comfort Accommodation, Kimana", "White-linen double bed with wooden headboard at Pleasant Comfort Accommodation, Kimana, Kenya": "Kitanda cha watu wawili chenye mashuka meupe na ubao wa mbao kichwani, Pleasant Comfort Accommodation, Kimana, Kenya"};
var im13=$$("img[alt]").filter(function(i){return ALT13[i.alt]});im13.forEach(function(i){i._en13=i.alt});
var rl13=$(".route"),rlab=rl13?rl13.getAttribute("aria-label"):"";
var RSW="Njia ya mchoro kutoka Kimana hadi Hifadhi ya Taifa ya Amboseli, takriban km 43, si kwa kipimo halisi";
function lang13(l){
im13.forEach(function(i){i.alt=l==="sw"?ALT13[i._en13]:i._en13});
$$("[data-tr]").forEach(function(e){e.textContent=tr(e.getAttribute("data-tr"))});
if(rl13)rl13.setAttribute("aria-label",l==="sw"?RSW:rlab);
if(typeof mqBuild13==="function")mqBuild13()}
var mqBuild13=null;
/* kinetic marquee: drifts, speeds up and skews with scroll velocity; one loop, only while visible */
var mh=$(".statement");
if(mh&&!rm&&window.IntersectionObserver){
var mq=document.createElement("div");mq.className="kmq";mq.setAttribute("aria-hidden","true");
var mt=document.createElement("div");mt.className="kmq-t";mq.appendChild(mt);mh.parentNode.insertBefore(mq,mh);
var WORDS=["Rest","Comfort","Kimana","Mountain views","Free WiFi","Secure parking"],setW=0,mx=0,vis=false,raf=0,ly=scrollY,vs=0;
mqBuild13=function(){var h="";for(var r=0;r<4;r++)WORDS.forEach(function(w){h+="<span>"+tr(w)+"</span><i></i>"});mt.innerHTML=h;setW=mt.scrollWidth/4;mx=0};
mqBuild13();addEventListener("resize",function(){setW=mt.scrollWidth/4});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){setW=mt.scrollWidth/4});
function tick(){raf=0;if(!vis||document.hidden)return;var y=scrollY,v=y-ly;ly=y;vs+=(v-vs)*.12;
mx-=.7+Math.min(Math.abs(vs),60)*.35;if(setW&&mx<=-setW)mx+=setW;
var sk=Math.max(-9,Math.min(9,vs*.3));mt.style.transform="translate3d("+mx.toFixed(1)+"px,0,0) skewX("+sk.toFixed(2)+"deg)";raf=requestAnimationFrame(tick)}
var mio=new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!raf){ly=scrollY;raf=requestAnimationFrame(tick)}},{rootMargin:"80px"});mio.observe(mq);
document.addEventListener("visibilitychange",function(){if(!document.hidden&&vis&&!raf)raf=requestAnimationFrame(tick)})}
/* holographic photo tilt with glare: desktop pointer only */
if(fine&&!rm&&matchMedia("(min-width:900px)").matches){
$$(".card .ph").forEach(function(p){var f=0,ev=null;
p.addEventListener("pointermove",function(e){ev=e;if(f)return;f=requestAnimationFrame(function(){f=0;var r=p.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height;
p.style.setProperty("--tx",((.5-y)*9).toFixed(2)+"deg");p.style.setProperty("--ty",((x-.5)*11).toFixed(2)+"deg");p.style.setProperty("--mx",(x*100).toFixed(1)+"%");p.style.setProperty("--my",(y*100).toFixed(1)+"%");p.classList.add("holo")})});
p.addEventListener("pointerleave",function(){cancelAnimationFrame(f);f=0;p.classList.remove("holo");["--tx","--ty"].forEach(function(k){p.style.removeProperty(k)})})})}
var _sl13=setLang;setLang=function(l,s){_sl13(l,s);lang13(l)};lang13(LANG);
})();
/* v14 */
(function(){
var K14=[["Your stay, step by step","Kukaa kwako, hatua kwa hatua"],["Arrive","Fika"],["Settle in","Jipumzishe"],["Stay connected","Endelea kuwasiliana"],["Check out","Kuondoka"],
["Look for the pink building with a prominent sign in Kimana. Check-in is from 14:00, with free parking on the first floor behind iron gates.","Tafuta jengo la waridi lenye ubao mkubwa wa jina huko Kimana. Kuingia ni kuanzia 14:00, na maegesho ya bure ghorofa ya kwanza nyuma ya malango ya chuma."],
["Air conditioning, a private bathroom with bath and shower, and free toiletries, bathrobes and slippers.","Kiyoyozi, bafu la kujitegemea lenye beseni na bafu ya kuoga, na vifaa vya usafi, majoho na makubadhi bila malipo."],
["Free WiFi, a balcony with mountain views and non-smoking rooms. A first aid kit is on site.","WiFi bila malipo, roshani yenye mandhari ya milima na vyumba visivyoruhusu uvutaji sigara. Kuna kisanduku cha huduma ya kwanza hapa."],
["Check-out is by 12:00. Airport pick-up is available for an extra charge, so ask when you book.","Kutoka ni kabla ya 12:00. Huduma ya kukuchukua uwanja wa ndege inapatikana kwa malipo ya ziada, uliza wakati wa kuweka nafasi."]];
K14.forEach(function(p){if(!SW[p[0]])SW[p[0]]=p[1]});
var doc14=document.documentElement;
/* sun-to-moon orb riding the progress bar */
if(!rm){var orb=document.createElement("div");orb.id="orb";orb.setAttribute("aria-hidden","true");document.body.appendChild(orb);var ot=false;
var ou=function(){ot=false;var h=doc14.scrollHeight-innerHeight,p=h>0?Math.min(1,Math.max(0,scrollY/h)):0;orb.style.transform="translate3d("+(p*(innerWidth-14)).toFixed(1)+"px,0,0)";orb.classList.toggle("moon",p>.9)};
addEventListener("scroll",function(){if(!ot){ot=true;requestAnimationFrame(ou)}},{passive:true});addEventListener("resize",ou);ou()}
/* scroll-pinned story: photos land on a pile and stay (real-object rule); text swaps */
var st=$("#stry");
if(st&&!rm){var arts=$$(".st-s",st),pin=$(".st-pin",st);
if(arts.length>1&&pin){var pile=document.createElement("div"),txs=document.createElement("div"),dots=document.createElement("div");pile.className="st-pile";txs.className="st-txs";dots.className="st-dots";dots.setAttribute("aria-hidden","true");
var RR=[-3,2.5,-1.5,3.5],DX=["-4%","5%","-2%","4%"];
var figs=arts.map(function(a,i){var f=$(".st-ph",a);f.style.setProperty("--r",RR[i%4]+"deg");f.style.setProperty("--dx",DX[i%4]);pile.appendChild(f);txs.appendChild(a);dots.appendChild(document.createElement("i"));return f});
pin.appendChild(pile);pin.appendChild(txs);pin.appendChild(dots);st.style.setProperty("--sn",arts.length);st.classList.add("on");
var wide=matchMedia("(min-width:900px)"),bg=document.createElement("div");bg.className="st-bg";bg.setAttribute("aria-hidden","true");bg.dataset.s="0";
bg.innerHTML='<div class="bs"><i class="s0"></i><i class="s1"></i><i class="s2"></i><i class="s3"></i></div><div class="bo"><i class="sun"></i><i class="moon"></i></div><div class="bn">'+arts.map(function(_,k){return"<span>0"+(k+1)+"</span>"}).join("")+'</div>'
+'<svg class="br r1" viewBox="0 0 1200 200" preserveAspectRatio="none"><path d="M0 200V140L160 120L300 130L420 90L470 62L560 56L700 58L790 66L860 96L980 118L1100 110L1200 128V200Z"/></svg>'
+'<svg class="br r2" viewBox="0 0 1200 200" preserveAspectRatio="none"><path d="M0 200V150Q120 100 240 140T480 120T720 150T960 110T1200 145V200Z"/></svg>'
+'<svg class="br r3" viewBox="0 0 1200 200" preserveAspectRatio="none"><path d="M0 200V170Q150 130 300 165T600 150T900 172T1200 150V200Z"/></svg>';
pin.insertBefore(bg,pin.firstChild);var nums=$$(".bn span",bg);if((navigator.connection&&navigator.connection.saveData)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=2)){st._lite=1;st.classList.add("st-lite")}
var fb=function(){bg.style.left="0px";var r=pin.getBoundingClientRect();bg.style.left=(-r.left)+"px";bg.style.width=doc14.clientWidth+"px"};fb();addEventListener("resize",fb);addEventListener("load",fb);
var dd=$$("i",dots),cs=-2,stk=false;
var su=function(){stk=false;var r=st.getBoundingClientRect(),tot=r.height-innerHeight,p=tot>0?Math.min(.9999,Math.max(0,-r.top/tot)):0,i=r.top>innerHeight*.55?-1:Math.min(arts.length-1,Math.floor(p*arts.length));
if(wide.matches)bg.style.setProperty("--sp",p.toFixed(3));var lv=r.bottom>0&&r.top<innerHeight;if(lv!==st._lv){st._lv=lv;st.classList.toggle("live",lv)}
if(lv&&!st._lite){var nw=performance.now();if(st._t&&nw-st._t<400){st._a=(st._a||0)+nw-st._t;st._c=(st._c||0)+1;if(st._c>=24){if(st._a/st._c>30){st._lite=1;st.classList.add("st-lite")}st._a=0;st._c=0}}st._t=nw}else st._t=0;
if(i===cs)return;cs=i;bg.dataset.s=Math.max(0,i);nums.forEach(function(n,k){n.className=k<i?"done":k===i?"on":""});figs.forEach(function(f,k){f.className="st-ph "+(k<i?"done":k===i?"on":"pre")});arts.forEach(function(a,k){a.className="st-s "+(k<i?"done":k===i?"on":"pre")});dd.forEach(function(d,k){d.className=k===i?"on":""})};
addEventListener("scroll",function(){if(!stk){stk=true;requestAnimationFrame(su)}},{passive:true});addEventListener("resize",su);su()}}
/* split-flap board for the two times on Home */
if(!rm&&window.IntersectionObserver&&Element.prototype.animate){
$$("[data-sf]").forEach(function(el,n){var fin=el.textContent.trim(),cells=[];
el.setAttribute("role","img");el.setAttribute("aria-label",fin);el.textContent="";el.classList.add("sf");
for(var i=0;i<fin.length;i++){var ch=fin.charAt(i),c=document.createElement("span");c.setAttribute("aria-hidden","true");
if(/\d/.test(ch)){c.className="sf-c";c.innerHTML='<span class="sf-h sf-t"><span>'+ch+'</span></span><span class="sf-h sf-b"><span>'+ch+'</span></span>';cells.push({c:c,t:+ch,v:+ch,top:c.children[0],bot:c.children[1]})}else{c.className="sf-c sep";c.textContent=ch}
el.appendChild(c)}
function flip(cl,next,done){var old=cl.v,ft=cl.top.cloneNode(true),fb=cl.bot.cloneNode(true);
cl.top.firstChild.textContent=next;ft.firstChild.textContent=old;fb.firstChild.textContent=next;ft.classList.add("fl");fb.classList.add("fl");fb.style.transform="rotateX(90deg)";cl.c.appendChild(ft);cl.c.appendChild(fb);
var a=ft.animate([{transform:"rotateX(0deg)"},{transform:"rotateX(-90deg)"}],{duration:70,easing:"ease-in",fill:"forwards"});
a.onfinish=function(){var b=fb.animate([{transform:"rotateX(90deg)"},{transform:"rotateX(0deg)"}],{duration:90,easing:"ease-out",fill:"forwards"});b.onfinish=function(){cl.bot.firstChild.textContent=next;ft.remove();fb.remove();cl.v=next;done()}}}
var io2=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;io2.disconnect();
cells.forEach(function(cl,i){var steps=5+i*3,left=steps;cl.v=(cl.t+10-steps)%10;cl.top.firstChild.textContent=cl.v;cl.bot.firstChild.textContent=cl.v;
setTimeout(function(){(function nx(){if(left<=0)return;left--;flip(cl,(cl.v+1)%10,nx)})()},250+n*120+i*110)})},{threshold:.6});
cells.forEach(function(cl){});io2.observe(el)})}
})();
/* offline support */
if("serviceWorker" in navigator)addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})});
/* the Google map needs internet: show directions text instead when offline */
function maps(){$$("iframe.map").forEach(function(f){var n=f.nextElementSibling;
if(!n||!n.classList.contains("map-off")){n=document.createElement("p");n.className="map-off";n.textContent="The map needs internet. Look for the pink building in Kimana, plus code 6G2P+4X.";f.after(n)}
var on=navigator.onLine;if(on&&f.style.display==="none")f.src=f.getAttribute("src");f.style.display=on?"":"none";n.hidden=on})}
addEventListener("online",maps);addEventListener("offline",maps);maps();
})();
