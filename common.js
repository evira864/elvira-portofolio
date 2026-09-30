"use strict";
document.documentElement.classList.add("js");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigasi");
const themeButton = document.querySelector(".theme-toggle");
menuButton.hidden = false;
themeButton.hidden = false;
const backdrop = document.querySelector('.nav-backdrop');
const closeButton = document.querySelector('.nav-close');
const mobile = matchMedia('(max-width: 1000px)');
function closeMenu(restore = false){
 navigation.classList.remove('open'); document.body.classList.remove('menu-open');
 menuButton.setAttribute('aria-expanded','false'); backdrop.hidden = true;
 navigation.inert = mobile.matches;
 if(restore) menuButton.focus();
}
function openMenu(){
 navigation.inert=false; navigation.classList.add('open'); document.body.classList.add('menu-open');
 menuButton.setAttribute('aria-expanded','true'); backdrop.hidden=false; closeButton.focus();
}
menuButton.addEventListener('click',()=>navigation.classList.contains('open')?closeMenu(true):openMenu());
closeButton.addEventListener('click',()=>closeMenu(true));
backdrop.addEventListener('click',()=>closeMenu(true));
navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>closeMenu(true)));
mobile.addEventListener('change',()=>closeMenu()); closeMenu();
document.addEventListener('keydown',event=>{
 if(!navigation.classList.contains('open'))return;
 if(event.key==='Escape'){closeMenu(true);return;}
 if(event.key==='Tab'){
  const nodes=[closeButton,...navigation.querySelectorAll('a')],first=nodes[0],last=nodes[nodes.length-1];
  if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
  else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
 }
});
function applyTheme(theme){
  const light = theme === "light";
  document.body.dataset.theme = light ? "light" : "dark";
  themeButton.setAttribute("aria-pressed", String(light));
  themeButton.textContent = light ? "☾" : "☀";
  themeButton.setAttribute("aria-label", "Pilih tampilan " + (light ? "gelap" : "terang"));
  document.querySelector('meta[name="theme-color"]').content = light ? "#f7f2ff" : "#100c1d";
}
try { applyTheme(localStorage.getItem("elvira-theme")); } catch { applyTheme("dark"); }
themeButton.addEventListener("click", () => {
  const theme = document.body.dataset.theme === "light" ? "dark" : "light";
  applyTheme(theme);
  try { localStorage.setItem("elvira-theme", theme); } catch {}
});
document.querySelector("#year").textContent = new Date().getFullYear();
const contact = window.PORTFOLIO_CONTACT || {};
function contactLink(target, label, href){ const a=document.createElement("a"); a.textContent=label; a.href=href; document.querySelector(target).replaceChildren(a); }
if(typeof contact.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) contactLink("#email-contact",contact.email,"mailto:"+encodeURIComponent(contact.email));
if(typeof contact.instagram === "string" && /^[a-zA-Z0-9._]{1,30}$/.test(contact.instagram)) contactLink("#social-contact","@"+contact.instagram,"https://www.instagram.com/"+contact.instagram+"/");
