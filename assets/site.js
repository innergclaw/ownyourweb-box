"use strict";
const compare = document.querySelector("#comparison");
const split = document.querySelector("#split");
split.addEventListener("input", () => {
  compare.style.setProperty("--split", split.value + "%");
  split.setAttribute("aria-valuetext", split.value + "% setup file");
});
const art = document.querySelector("#art"), scatter = document.querySelector("#scatter");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let scattered = false;
const move = (x,y,r) => {
  art.style.setProperty("--x", x + "px");
  art.style.setProperty("--y", y + "px");
  art.style.setProperty("--r", r + "deg");
};
art.addEventListener("pointermove", e => {
  if (scattered || reduced.matches || e.pointerType === "touch") return;
  const b = art.getBoundingClientRect();
  move((e.clientX-b.left-b.width/2)/18,(e.clientY-b.top-b.height/2)/18,0);
});
art.addEventListener("pointerleave", () => {if(!scattered)move(0,0,0);});
scatter.addEventListener("click", () => {
  scattered = !scattered;
  move(scattered?-12:0,scattered?9:0,scattered?-10:0);
  scatter.textContent = scattered ? "Reset the art" : "Scatter the art";
});
