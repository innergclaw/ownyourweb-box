"use strict";
const {brand,tagline,quote,items} = window.SHOWCASE;
const $ = s => document.querySelector(s);
const stage = $("#stage"), choices = $("#choices"), buttons = [];
let current = 0;
$("#demo-brand").textContent = brand;
$("#tagline").textContent = tagline;
$("#quote").textContent = quote;
items.forEach((item,i) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = item.name;
  button.addEventListener("click",()=>select(i));
  choices.appendChild(button);buttons.push(button);
});
function select(index,announce=true) {
  current=(index+items.length)%items.length;
  const item=items[current], link=$("#item-link"), img=$("#drink-image");
  stage.style.setProperty("--drink-color", item.color);
  $("#drink").textContent=item.name;
  $("#type").textContent=item.type;
  $("#price").textContent=item.price;
  $("#description").textContent=item.description;
  img.src=item.image;
  img.alt=item.name+" illustration";
  $("#notes").replaceChildren(...item.notes.map(note=>{const li=document.createElement("li");li.textContent=note;return li;}));
  let target=null;
  try { const parsed=new URL(item.link); if(parsed.protocol==="https:"||parsed.protocol==="http:")target=parsed.href; } catch {}
  link.hidden=!target;
  if(target)link.href=target;else link.removeAttribute("href");
  buttons.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===current)));
  if(announce)$("#announce").textContent=item.name+", item "+(current+1)+" of "+items.length;
}
$("#previous").addEventListener("click",()=>select(current-1));
$("#next").addEventListener("click",()=>select(current+1));
choices.addEventListener("keydown", e=>{
  if(e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;
  e.preventDefault();select(current+(e.key==="ArrowLeft"?-1:1));buttons[current].focus();
});
select(0,false);
