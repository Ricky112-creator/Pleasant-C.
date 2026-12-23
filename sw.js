/* Offline cache: every page and asset is saved on the first visit.
   Online: fresh copy first. Offline or slow (3s): saved copy. Bump V when files are removed or renamed. */
var V="pc-v1";
var FILES=[
 "404.html",
 "assets/app.js",
 "assets/fonts/caveat-500.woff2",
 "assets/icons/apple-touch-icon.png",
 "assets/icons/icon-192.png",
 "assets/icons/icon-512.png",
 "assets/img/basin.jpg",
 "assets/img/bath.jpg",
 "assets/img/check.jpg",
 "assets/img/colour.jpg",
 "assets/img/double.jpg",
 "assets/img/teal.jpg",
 "assets/img/walkway.jpg",
 "assets/pen.svg",
 "assets/style.css",
 "contact.html",
 "index.html",
 "info.html",
 "manifest.webmanifest",
 "privacy.html",
 "rooms.html"
];
var root=new URL("./",self.location).href;
/* Cloudflare Pages serves rooms.html as /rooms, so both share one cache entry */
function key(u){var x=new URL(u,root);return x.origin+x.pathname.replace(/\.html$/,"").replace(/\/index$/,"/")}
function put(c,u,res){
 /* a redirected response cannot answer a page load, so store a plain copy */
 return res.blob().then(function(b){return c.put(key(u),new Response(b,{status:res.status,headers:res.headers}))})}
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){
 return Promise.all(FILES.map(function(f){return fetch(f,{cache:"reload"}).then(function(r){
  if(!r.ok)throw new Error(f);return put(c,f,r)})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){
 return Promise.all(ks.filter(function(k){return k.indexOf("pc-")===0&&k!==V}).map(function(k){return caches.delete(k)}))
}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var q=e.request;
 if(q.method!=="GET"||q.url.indexOf(root)!==0)return;
 var open=caches.open(V);
 var net=fetch(q).then(function(r){
  if(r.status===200){var copy=r.clone();e.waitUntil(open.then(function(c){return put(c,q.url,copy)}))}
  return r});
 e.waitUntil(net.catch(function(){}));
 e.respondWith(open.then(function(c){return c.match(key(q.url)).then(function(hit){
  if(!hit)return net.catch(function(){return q.mode==="navigate"?c.match(key("404.html")):Response.error()});
  var slow=new Promise(function(ok){setTimeout(ok,3000,hit)});
  return Promise.race([net.then(function(r){return r.status<500?r:hit},function(){return hit}),slow])})}))});
