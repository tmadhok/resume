(()=>{"use strict";
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const roles=JSON.parse($("#role-index").textContent);
const root=document.body.dataset.root;
const select=$("#role-select");
select.addEventListener("change",()=>{location.href=root+"profiles/"+select.value+"/"});
function routeOldHash(){const hash=decodeURIComponent(location.hash.slice(1));const match=roles.find(r=>r.file===hash);if(match&&match.slug!==document.body.dataset.slug)location.replace(root+"profiles/"+match.slug+"/");}
try{routeOldHash();window.addEventListener("hashchange",routeOldHash)}catch{}
const theme=$("#theme");try{if(localStorage.getItem("tm-theme")==="dark")document.body.classList.add("dark")}catch{}
const setLabel=()=>{theme.textContent=document.body.classList.contains("dark")?"Light mode":"Theme";theme.setAttribute("aria-pressed",String(document.body.classList.contains("dark")))};setLabel();
theme.addEventListener("click",()=>{document.body.classList.toggle("dark");try{localStorage.setItem("tm-theme",document.body.classList.contains("dark")?"dark":"light")}catch{}setLabel()});
const items=$$("[data-highlight]"), chips=$$(".chip"), counts=$("#result");let focus="all",q="";
function matches(el,k){return k==="all"||el.dataset.tags.split("|").includes(k)}
function apply(){let count=0;for(const el of items){const good=matches(el,focus)&&el.textContent.toLowerCase().includes(q);el.hidden=!good;if(good)count++}for(const box of $$("details.job,.project-card,.skill-card")){const contained=Array.from(box.querySelectorAll("[data-highlight]"));if(contained.length)box.hidden=contained.every(x=>x.hidden);}
counts.textContent="Showing "+count+" of "+items.length+" highlights";$("#empty").hidden=count!==0;
for(const chip of chips)chip.setAttribute("aria-pressed",String(chip.dataset.focus===focus));}
chips.forEach(chip=>{chip.querySelector("small").textContent=items.filter(x=>matches(x,chip.dataset.focus)).length;chip.addEventListener("click",()=>{focus=chip.dataset.focus;apply()})});
$("#q").addEventListener("input",e=>{q=e.target.value.toLowerCase().trim();apply()});
$("#expand").addEventListener("click",()=>$$("details.job").forEach(x=>x.open=true));$("#collapse").addEventListener("click",()=>$$("details.job").forEach(x=>x.open=false));
$$(".timeline a").forEach(a=>a.addEventListener("click",()=>{const target=$(a.getAttribute("href"));if(target){target.hidden=false;target.open=true}}));
$("#print").addEventListener("click",()=>{const states=items.map(x=>x.hidden),jobs=$$("details.job"),opens=jobs.map(x=>x.open);items.forEach(x=>x.hidden=false);$$(".job,.project-card,.skill-card").forEach(x=>x.hidden=false);jobs.forEach(x=>x.open=true);window.print();items.forEach((x,i)=>x.hidden=states[i]);jobs.forEach((x,i)=>x.open=opens[i]);apply()});
$("#share").addEventListener("click",async()=>{const url=new URL(root+"profiles/"+document.body.dataset.slug+"/",location.href).href;try{await navigator.clipboard.writeText(url);$("#share").textContent="Link copied"}catch{window.prompt("Copy this profile link",url)}});
apply();
})();
