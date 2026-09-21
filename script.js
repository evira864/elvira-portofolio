"use strict";
(() => {
 const dialog=document.querySelector('#demo-dialog'),content=document.querySelector('#demo-content');let opener,cleanup=()=>{},generation=0;
 document.querySelector('#close-dialog').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>{generation++;cleanup();cleanup=()=>{};opener?.focus();});
 const demos={memory:['Memory Bloom',memory],text:['Text Studio',studio],savings:['Dream Pocket',savings]};
 document.querySelectorAll('[data-demo]').forEach(button=>{button.hidden=false;button.addEventListener('click',()=>{cleanup();generation++;opener=button;document.querySelector('#demo-title').textContent=demos[button.dataset.demo][0];content.replaceChildren();cleanup=demos[button.dataset.demo][1]()||(()=>{});dialog.showModal();});});
 function memory(){
  content.innerHTML='<p>Buka dua kartu untuk mencari simbol yang sama. Cocokkan empat pasangan!</p><div class="demo-stats"><span id="memory-moves">Langkah: 0</span><span id="memory-pairs">Pasangan: 0 / 4</span></div><div class="memory-grid" id="memory-grid" aria-label="Delapan kartu memori"></div><button type="button" class="button" id="memory-reset">Acak ulang ↻</button><p class="demo-feedback" id="memory-status" role="status">Pilih kartu pertama.</p>';
  const grid=document.querySelector('#memory-grid'),status=document.querySelector('#memory-status');let first=null,locked=false,moves=0,pairs=0,timer=null;
  function reset(){clearTimeout(timer);first=null;locked=false;moves=0;pairs=0;grid.replaceChildren();document.querySelector('#memory-moves').textContent='Langkah: 0';document.querySelector('#memory-pairs').textContent='Pasangan: 0 / 4';status.textContent='Pilih kartu pertama.';
   const deck=['✦','♡','☾','❀','✦','♡','☾','❀'];for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}
   deck.forEach((symbol,index)=>{const card=document.createElement('button');card.className='memory-card';card.type='button';card.textContent='?';card.setAttribute('aria-label','Kartu '+(index+1)+', tertutup');let matched=false;
    card.addEventListener('click',()=>{if(locked||matched||first?.card===card)return;card.textContent=symbol;card.classList.add('is-open');card.setAttribute('aria-label','Kartu '+(index+1)+', '+symbol);
     if(!first){first={card,symbol,index,match:()=>{matched=true;}};status.textContent='Pilih kartu kedua.';return;}
     moves++;document.querySelector('#memory-moves').textContent='Langkah: '+moves;
     if(first.symbol===symbol){matched=true;first.match();card.classList.add('is-match');first.card.classList.add('is-match');card.setAttribute('aria-label','Kartu '+(index+1)+', '+symbol+', cocok');first.card.setAttribute('aria-label','Kartu '+(first.index+1)+', '+symbol+', cocok');card.setAttribute('aria-disabled','true');first.card.setAttribute('aria-disabled','true');first=null;pairs++;document.querySelector('#memory-pairs').textContent='Pasangan: '+pairs+' / 4';status.textContent=pairs===4?'Selesai! Empat pasangan ditemukan dalam '+moves+' langkah.':'Cocok! Cari pasangan berikutnya.';}
     else{locked=true;const previous=first;status.textContent='Belum cocok. Ingat posisinya, lalu coba lagi.';timer=setTimeout(()=>{for(const [el,n] of [[previous.card,previous.index],[card,index]]){el.textContent='?';el.classList.remove('is-open');el.setAttribute('aria-label','Kartu '+(n+1)+', tertutup');}first=null;locked=false;status.textContent='Pilih kartu pertama.';},850);}
    });grid.append(card);});
  }
  document.querySelector('#memory-reset').addEventListener('click',reset);reset();return()=>clearTimeout(timer);
 }
 function studio(){
  content.innerHTML='<p>Rapikan tulisanmu tanpa mengirim teks ke server.</p><label for="studio-input">Teks kamu</label><textarea id="studio-input" maxlength="10000" placeholder="Tulis ide kreatifmu di sini…"></textarea><div id="studio-stats" class="text-stats" aria-live="polite">0 kata · 0 karakter</div><div class="demo-actions"><button class="secondary-button" id="text-upper" type="button">HURUF BESAR</button><button class="secondary-button" id="text-lower" type="button">huruf kecil</button><button class="secondary-button" id="text-trim" type="button">Rapikan spasi</button></div><div class="demo-actions"><button class="button" id="text-copy" type="button">Salin teks</button><button class="secondary-button" id="text-clear" type="button">Kosongkan</button></div><p class="demo-feedback" id="text-status" role="status"></p>';
  const input=document.querySelector('#studio-input'),stats=document.querySelector('#studio-stats'),status=document.querySelector('#text-status');let request=0;const session=generation;
  function update(){const text=input.value;stats.textContent=(text.trim()?text.trim().split(/\s+/u).length:0)+' kata · '+Array.from(text).length+' karakter';request++;status.textContent='';}
  input.addEventListener('input',update);
  const actions={'text-upper':s=>s.toLocaleUpperCase('id-ID'),'text-lower':s=>s.toLocaleLowerCase('id-ID'),'text-trim':s=>s.split('\n').map(line=>line.trim().replace(/[\t ]+/g,' ')).join('\n').trim(),'text-clear':()=>''};
  for(const [id,fn] of Object.entries(actions))document.querySelector('#'+id).addEventListener('click',()=>{input.value=fn(input.value);update();input.focus();});
  document.querySelector('#text-copy').addEventListener('click',async()=>{if(!input.value.trim()){status.textContent='Tulis teks terlebih dahulu.';input.focus();return;}const current=++request;try{if(!navigator.clipboard?.writeText)throw Error();await navigator.clipboard.writeText(input.value);if(generation===session&&current===request)status.textContent='Teks berhasil disalin.';}catch{if(generation!==session||current!==request)return;input.focus();input.select();status.textContent='Salin otomatis tidak tersedia. Teks sudah dipilih; silakan salin manual.';}});
 }
 function savings(){
  content.innerHTML='<p>Simulasi sederhana dengan setoran tetap setiap minggu, tanpa bunga atau biaya.</p><form id="savings-form"><label for="savings-target">Target tabungan (Rp)</label><input id="savings-target" type="number" min="1" max="1000000000000" step="1" placeholder="1000000" required><label for="savings-current">Sudah terkumpul (Rp)</label><input id="savings-current" type="number" min="0" max="1000000000000" step="1" value="0" required><label for="savings-weekly">Tabungan per minggu (Rp)</label><input id="savings-weekly" type="number" min="1" max="1000000000000" step="1" placeholder="50000" required><div class="demo-actions"><button class="button" type="submit">Hitung rencana ↗</button><button class="secondary-button" type="reset">Ulangi</button></div></form><div id="savings-result" class="result-box" role="status" hidden></div>';
  const form=document.querySelector('#savings-form'),result=document.querySelector('#savings-result');const rupiah=n=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n);
  form.addEventListener('submit',event=>{event.preventDefault();const target=document.querySelector('#savings-target').valueAsNumber,current=document.querySelector('#savings-current').valueAsNumber,weekly=document.querySelector('#savings-weekly').valueAsNumber;result.hidden=false;
   if(![target,current,weekly].every(n=>Number.isSafeInteger(n)&&n<=1e12)||target<=0||current<0||weekly<=0){result.textContent='Isi nominal rupiah bulat yang valid. Target dan setoran harus lebih dari nol (maksimum 1 triliun).';return;}
   const remaining=Math.max(0,target-current),weeks=Math.ceil(remaining/weekly),percent=Math.min(100,Math.floor(current/target*100));
   result.replaceChildren();const heading=document.createElement('strong');heading.textContent=remaining?weeks.toLocaleString('id-ID')+' minggu lagi':'Target sudah tercapai!';const detail=document.createElement('p');detail.textContent='Sisa target: '+rupiah(remaining)+'. Terkumpul '+percent+'% dari target.';const bar=document.createElement('progress');bar.max=100;bar.value=percent;bar.setAttribute('aria-label','Kemajuan tabungan '+percent+' persen');result.append(heading,detail,bar);
  });form.addEventListener('reset',()=>{result.hidden=true;result.replaceChildren();});
 }
})();
