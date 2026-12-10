"use strict";
const {brand,tagline,quote,items}=window.SHOWCASE;
const $=s=>document.querySelector(s), stage=$("#stage"),pour=$("#pour"), plate=$(".plate"), form=$("#builder"), ing=$("#ingredients"), dialog=$("#bag"), choices=$("#choices");
const rm=matchMedia("(prefers-reduced-motion: reduce)"), bag=[], buttons=[];
let selected=0,qty=1,filter="All",timer;
const say=t=>$("#status").textContent=t;
const cash=n=>"$"+(n/100).toFixed(2);
const word=brand.replace(/\.$/,"")+".";
$("#brand").textContent=word;$("#foot-brand").textContent=word;$("#tagline").textContent=tagline;
function button(label,fn){const b=document.createElement("button");b.type="button";b.textContent=label;b.addEventListener("click",fn);return b;}
function pick(i, animate=true){
 selected=(i+items.length)%items.length;
 const item=items[selected];
 clearTimeout(timer);pour.classList.remove("run");plate.classList.remove("run");
 if(animate&&!rm.matches){stage.style.setProperty("--pour-color",item.color);void pour.offsetWidth;pour.classList.add("run");plate.classList.add("run");timer=setTimeout(()=>{stage.style.setProperty("--drink-color",item.color);pour.classList.remove("run");plate.classList.remove("run");},595);}
 else stage.style.setProperty("--drink-color",item.color);
 $("#type").textContent=item.type;$("#drink").textContent=item.name;$("#description").textContent=item.description;
 $("#ghost").textContent=item.name.split(" ")[0].slice(0,7).toUpperCase()+".";
 $("#index").textContent="BOX 01 / SHOWCASE · "+String(selected+1).padStart(2,"0")+" OF "+String(items.length).padStart(2,"0");
 $("#drink-image").src=item.image;$("#drink-image").alt=item.name+" illustration";
 ing.replaceChildren(...item.notes.map((n,i)=>{const li=document.createElement("li"), seq=document.createElement("span");seq.textContent="INGREDIENT / "+String(i+1).padStart(2,"0");li.append(seq,document.createTextNode(n));return li;}));
 ing.scrollLeft=0;
 for(const [j,b] of buttons.entries())b.setAttribute("aria-pressed",String(j===selected));
 form.reset();qty=1;total();
 if(animate)say(item.name+", item "+(selected+1)+" of "+items.length);
}
items.forEach((item,i)=>{const b=button(item.name,()=>pick(i));buttons.push(b);choices.append(b);});
$("#back").onclick=()=>pick(selected-1);$("#next").onclick=()=>pick(selected+1);
choices.addEventListener("keydown",e=>{if(e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;e.preventDefault();pick(selected+(e.key==="ArrowRight"?1:-1));buttons[selected].focus()});
const extras=()=>[...form.querySelectorAll('[name="extra"]:checked')];
function unit(){return Math.round(Number(items[selected].price.replace(/[^0-9.]/g,""))*100)+Number(form.elements.size.value)+extras().reduce((a,e)=>a+Number(e.value),0)}
function total(){$("#qty").value=qty;$("#price").value=cash(unit()*qty);$("#less").disabled=qty===1;$("#more").disabled=qty===9;}
form.addEventListener("input",total);
$("#less").onclick=()=>{qty=Math.max(1,qty-1);total()};$("#more").onclick=()=>{qty=Math.min(9,qty+1);total()};
function renderBag(){
 $("#bag-count").textContent=bag.reduce((a,e)=>a+e.qty,0);
 $("#bag-total").value=cash(bag.reduce((a,e)=>a+e.cost,0));$("#clear-bag").disabled=!bag.length;
 const rows=bag.map((entry,i)=>{const li=document.createElement("li");li.textContent=entry.qty+" × "+entry.name+" ("+entry.options+") · "+cash(entry.cost)+" ";const remove=button("Remove",()=>{bag.splice(i,1);renderBag();dialog.querySelector("button").focus()});remove.setAttribute("aria-label","Remove "+entry.name);li.append(remove);return li});
 if(!rows.length){const li=document.createElement("li");li.textContent="Your demo bag is empty.";rows.push(li)}
 $("#bag-items").replaceChildren(...rows);
}
form.onsubmit=e=>{e.preventDefault();const options=[form.elements.size.value==="100"?"Large":"Regular",...extras().map(x=>x.labels[0].textContent.trim().split(" +")[0])];bag.push({name:items[selected].name,qty,cost:unit()*qty,options:options.join(", ")});renderBag();say("Added "+qty+" "+items[selected].name+" to your demo bag.");};
$("#bag-open").onclick=()=>{renderBag();dialog.showModal()};$("#clear-bag").onclick=()=>{bag.length=0;renderBag();dialog.querySelector("button").focus()};
function category(item){const t=item.type.split(" /")[0];return ({ESPRESSO:"Espresso",MOCHA:"Espresso","COLD BREW":"Cold brew",MATCHA:"Matcha"})[t]||t;}
for(const label of ["All",...new Set(items.map(category))])$("#filters").append(button(label,()=>{filter=label;renderMenu()}));
function renderMenu(){
 $("#menu-grid").replaceChildren(...items.flatMap((item,i)=>{
  if(filter!=="All"&&category(item)!==filter)return [];
  const b=button("",()=>{pick(i);stage.scrollIntoView({behavior:rm.matches?"auto":"smooth"});const h=$("#drink");h.tabIndex=-1;h.focus({preventScroll:true})});
  b.className="card";b.style.setProperty("--card",item.color);
  const label=document.createElement("span"),img=document.createElement("img"),title=document.createElement("strong"),price=document.createElement("span");
  label.className="stamp";label.textContent=item.type;img.src=item.image;img.alt="";img.loading="lazy";title.textContent=item.name;price.textContent=item.price;
  b.append(label,img,title,price);return [b];
 }));
 for(const b of $("#filters").children)b.setAttribute("aria-pressed",String(b.textContent===filter));
}
function move(dir){ing.scrollBy({left:dir*((ing.firstElementChild?.getBoundingClientRect().width||160)+10),behavior:rm.matches?"auto":"smooth"})}
$("#ingredients-back").onclick=()=>move(-1);$("#ingredients-next").onclick=()=>move(1);
let drag=null;
ing.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse"||e.button!==0)return;drag={x:e.clientX,l:ing.scrollLeft};ing.setPointerCapture(e.pointerId);ing.classList.add("drag")});
ing.addEventListener("pointermove",e=>{if(drag)ing.scrollLeft=drag.l+drag.x-e.clientX});
for(const ev of ["pointerup","pointercancel","lostpointercapture"])ing.addEventListener(ev,()=>{drag=null;ing.classList.remove("drag")});
const q=$("#quote");
q.replaceChildren(...quote.split(/\s+/).flatMap((w,i)=>{const s=document.createElement("span");s.textContent=w;s.style.transitionDelay=Math.min(i*45,600)+"ms";return [s,document.createTextNode(" ")]}));
if(!rm.matches&&"IntersectionObserver"in window){q.classList.add("waiting");const io=new IntersectionObserver(x=>{if(x.some(e=>e.isIntersecting)){q.classList.remove("waiting");io.disconnect()}},{threshold:.2});io.observe(q);}
pick(0,false);renderBag();renderMenu();
