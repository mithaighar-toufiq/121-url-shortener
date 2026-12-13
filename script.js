
"use strict";
var $=function(id){return document.getElementById(id)};
function load(){try{return JSON.parse(localStorage.getItem("p121-links"))||[]}catch(e){return[]}}
function save(l){try{localStorage.setItem("p121-links",JSON.stringify(l))}catch(e){}}
var links=load();
var ALPH="abcdefghjkmnpqrstuvwxyz23456789";
function genCode(){var c="";do{c="";for(var i=0;i<6;i++)c+=ALPH[Math.floor(Math.random()*ALPH.length)];}
 while(links.some(function(l){return l.code===c}));return c;}
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}
function render(){
 var q=$("search").value.trim().toLowerCase();
 var list=links.filter(function(l){return !q||l.code.toLowerCase().indexOf(q)>-1||l.url.toLowerCase().indexOf(q)>-1});
 if(!links.length){$("list").innerHTML="<p>No links yet. Create your first short link above.</p>";return;}
 if(!list.length){$("list").innerHTML="<p>No links match your search.</p>";return;}
 $("list").innerHTML="<table><tr><th>Code</th><th>Destination</th><th>Clicks</th><th>Created</th><th></th></tr>"+
 list.map(function(l){return "<tr><td><code>#/go/"+esc(l.code)+"</code></td><td>"+esc(l.url)+"</td><td>"+l.clicks+"</td><td>"+l.created+
 '</td><td><button class="small" data-open="'+esc(l.code)+'">Open</button> <button class="small ghost" data-copy="'+esc(l.code)+'">Copy</button> <button class="small danger" data-del="'+esc(l.code)+'">Delete</button></td></tr>'}).join("")+"</table>";
 Array.prototype.forEach.call($("list").querySelectorAll("[data-open]"),function(b){b.onclick=function(){location.hash="#/go/"+b.dataset.open;};});
 Array.prototype.forEach.call($("list").querySelectorAll("[data-del]"),function(b){b.onclick=function(){
   links=links.filter(function(l){return l.code!==b.dataset.del});save(links);render();};});
 Array.prototype.forEach.call($("list").querySelectorAll("[data-copy]"),function(b){b.onclick=function(){
   var full=location.href.split("#")[0]+"#/go/"+b.dataset.copy;
   if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(full).catch(function(){});
   b.textContent="Copied";setTimeout(function(){b.textContent="Copy"},1200);};});
}
$("search").addEventListener("input",render);
$("form").addEventListener("submit",function(e){e.preventDefault();
 var url=$("url").value.trim(),custom=$("custom").value.trim();
 $("err").textContent="";$("ok").textContent="";
 var parsed=null;try{parsed=new URL(url);}catch(err){}
 if(!parsed||!/^https?:$/.test(parsed.protocol)){$("err").textContent="Enter a valid http:// or https:// URL.";return;}
 if(custom&&!/^[A-Za-z0-9_-]{3,16}$/.test(custom)){$("err").textContent="Custom code must be 3–16 letters, numbers, - or _.";return;}
 if(custom&&links.some(function(l){return l.code===custom})){$("err").textContent="That code is already taken. Pick another.";return;}
 var code=custom||genCode();
 links.unshift({code:code,url:url,clicks:0,created:new Date().toISOString().slice(0,10)});
 save(links);render();
 $("ok").textContent="Created: #/go/"+code+" (works only in this browser)";
 $("url").value="";$("custom").value="";
});
var timer=null;
function route(){
 var m=location.hash.match(/^#\/go\/(.+)$/);
 if(!m){$("redirect").style.display="none";return;}
 var code=decodeURIComponent(m[1]);
 var link=links.filter(function(l){return l.code===code})[0];
 $("redirect").style.display="grid";
 if(!link){$("rTitle").textContent="Link not found";$("rText").textContent="No local mapping for code \""+code+"\". It may have been created in another browser.";return;}
 link.clicks++;save(links);render();
 $("rTitle").textContent="Redirecting…";
 $("rText").textContent="Taking you to "+link.url+" in 2 seconds (click #"+link.clicks+").";
 clearTimeout(timer);
 timer=setTimeout(function(){location.href=link.url;},2000);
}
$("rCancel").onclick=function(){clearTimeout(timer);$("redirect").style.display="none";location.hash="";};
window.addEventListener("hashchange",route);
render();route();
