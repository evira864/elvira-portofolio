"use strict";
(() => {
 const reduced = matchMedia("(prefers-reduced-motion: reduce)");
 const control = document.createElement("button"); control.type="button"; control.className="motion-toggle";
 let paused=false;try{paused=localStorage.getItem("elvira-motion")==="paused";}catch{}
 function sync(){document.body.classList.toggle("motion-paused",paused||reduced.matches);control.textContent=paused||reduced.matches?"▷ Animasi dijeda":"Ⅱ Jeda animasi";control.setAttribute("aria-pressed",String(paused||reduced.matches));control.disabled=reduced.matches;control.title=reduced.matches?"Mengikuti pengaturan pengurangan gerakan perangkat":"Atur animasi dekoratif";}
 control.addEventListener("click",()=>{paused=!paused;sync();try{localStorage.setItem("elvira-motion",paused?"paused":"playing");}catch{}});
 reduced.addEventListener("change",sync);sync();document.querySelector(".footer-bottom").append(control);
 document.addEventListener("visibilitychange",()=>document.body.classList.toggle("tab-inactive",document.hidden));
 if(!reduced.matches && "IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}}),{threshold:.08});document.querySelectorAll(".section").forEach(el=>{el.classList.add("reveal");observer.observe(el);});}
 const photo=document.querySelector("#profile-photo");if(photo){const files=["assets/fotoprofil.png","assets/fotoprofil.jpg","assets/fotoprofil.jpeg"];let n=0;photo.onload=()=>{photo.hidden=false;document.querySelector("#profile-initials").hidden=true;};photo.onerror=()=>{if(n<files.length)photo.src=files[n++];};photo.src=files[n++];}
})();
