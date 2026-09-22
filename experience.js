"use strict";
(() => {
 const reduced = matchMedia("(prefers-reduced-motion: reduce)");
 const control = document.createElement("button"); control.type="button"; control.className="motion-toggle";
 let paused=false;try{paused=localStorage.getItem("elvira-motion")==="paused";}catch{}
 function sync(){document.body.classList.toggle("motion-paused",paused||reduced.matches);control.textContent=paused||reduced.matches?"▷ Gerakan nonaktif":"Ⅱ Hentikan gerakan";control.setAttribute("aria-pressed",String(paused||reduced.matches));control.disabled=reduced.matches;control.title=reduced.matches?"Mengikuti pengaturan pengurangan gerakan perangkat":"Kendalikan gerakan visual";}
 control.addEventListener("click",()=>{paused=!paused;sync();try{localStorage.setItem("elvira-motion",paused?"paused":"playing");}catch{}});
 reduced.addEventListener("change",sync);sync();document.querySelector(".footer-bottom").append(control);
 document.addEventListener("visibilitychange",()=>document.body.classList.toggle("tab-inactive",document.hidden));
 if(!reduced.matches && "IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}}),{threshold:.08});document.querySelectorAll(".section").forEach(el=>{el.classList.add("reveal");observer.observe(el);});}
 const photo=document.querySelector("#profile-photo");
 if(photo){
  const profile=window.PORTFOLIO_PROFILE || {};
  const initials=document.querySelector("#profile-initials");
  let preferred="";
  if(typeof profile.imageUrl === "string" && profile.imageUrl.trim()){
   const raw=profile.imageUrl.trim();
   try { const url=new URL(raw,document.baseURI);
    // Only public web URLs and relative local assets; never script URLs.
    if(["https:","http:"].includes(url.protocol) || (url.protocol==="file:" && !/^[a-z][a-z0-9+.-]*:/i.test(raw) && !raw.startsWith("//"))) preferred=url.href;
   } catch {}
  }
  const files=[...new Set([preferred,"assets/fotoprofil.png","assets/fotoprofil.jpg","assets/fotoprofil.jpeg"].filter(Boolean))];
  photo.alt=typeof profile.imageAlt==="string" && profile.imageAlt.trim()?profile.imageAlt:"Potret Elvira Julia Rahmadhany";
  if(typeof profile.objectPosition==="string" && CSS.supports("object-position",profile.objectPosition)) photo.style.objectPosition=profile.objectPosition;
  photo.referrerPolicy="no-referrer";
  let next=0;
  photo.onload=()=>{photo.hidden=false;initials.hidden=true;};
  photo.onerror=()=>{photo.hidden=true;initials.hidden=false;if(next<files.length)photo.src=files[next++];};
  photo.src=files[next++];
 }
})();
