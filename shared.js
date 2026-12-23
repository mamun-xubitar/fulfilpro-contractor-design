// Icons and small helpers shared by both prototypes. Screens are plain template strings; every screen has its own #hash.
const PATHS={
clip:'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2',
people:'M17 20h5v-2a4 4 0 00-3-3.87M9 20H2v-2a4 4 0 014-4h3a4 4 0 014 4v2zM12 7a4 4 0 11-8 0 4 4 0 018 0zm6 3a3 3 0 100-6 3 3 0 000 6z',
headset:'M4 14v-2a8 8 0 0116 0v2M4 14a2 2 0 012-2h1v6H6a2 2 0 01-2-2v-2zm16 0a2 2 0 00-2-2h-1v6h1a2 2 0 002-2v-2zm0 2v1a4 4 0 01-4 4h-3',
doc:'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
pen:'M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z',
swap:'M20 7h-9m0 0 3-3m-3 3 3 3M4 17h9m0 0-3-3m3 3-3 3M5 7h2m10 10h2',
task:'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4',
chat:'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z',
mail:'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
pin:'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z',
cart:'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z',
box:'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4',
users:'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z',
cog:'M12 15a3 3 0 100-6 3 3 0 000 6z M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-2.9 1.2V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-2.9-1.2l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00-1.2-2.9H3a2 2 0 110-4h.1a1.7 1.7 0 001.2-2.9l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 002.9-1.2V3a2 2 0 114 0v.1a1.7 1.7 0 002.9 1.2l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 001.2 2.9h.1a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z',
bell:'M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2c0 .5-.2 1-.6 1.4L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9',
x:'M6 18L18 6M6 6l12 12',plus:'M12 4v16m8-8H4',check:'M5 13l4 4L19 7',lock:'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
clock:'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',cal:'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
phone:'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z',
eye:'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.5 12C3.7 7.9 7.5 5 12 5s8.3 2.9 9.5 7c-1.2 4.1-5 7-9.5 7s-8.3-2.9-9.5-7z',
trash:'M19 7l-.9 12.1A2 2 0 0116.1 21H7.9a2 2 0 01-2-1.9L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16',
search:'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',sync:'M4 4v5h.6m15.3 2A8 8 0 004.6 9M4.6 9H9m11 11v-5h-.6m0 0a8 8 0 01-15.3-2m15.3 2H15',merge:'M7 6a2 2 0 100-4 2 2 0 000 4zm0 0v12m0 0a2 2 0 100 4 2 2 0 000-4zm10-4a2 2 0 100-4 2 2 0 000 4zm0-2c-6 0-10-2-10-6',
upload:'M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M16 8l-4-4m0 0L8 8m4-4v12',back:'M10 19l-7-7 7-7M3 12h18',go:'M9 5l7 7-7 7',warn:'M12 9v2m0 4h.01M10.29 3.86 1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z',
out:'M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1',send:'M6 12L3.27 3.13A59.8 59.8 0 0121.49 12 59.8 59.8 0 013.27 20.87L6 12zm0 0h7.5',info:'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',star:'M12 3l2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3 1.2-6.2L3 9.5l6.3-.8z',chev:'M11 19l-7-7 7-7m8 14l-7-7 7-7',down:'M6 9l6 6 6-6',menu:'M4 6h16M4 12h16M4 18h16'};
const ic=(n,s='')=>`<svg class="i ${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="${PATHS[n]}"/></svg>`;
const chip=(t,c='')=>`<span class="chip ${c}">${t}</span>`;
const opt=(a,sel)=>a.map(o=>`<option${o===sel?' selected':''}>${o}</option>`).join('');
const fld=(l,inner,cls='')=>`<label class="f ${cls}"><span>${l}</span>${inner}</label>`;
// Dates are written out ("15 Feb 2027") so they read the same in every country.
const day_=v=>v?`${+v.slice(8)} ${'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[v.slice(5,7)-1]} ${v.slice(0,4)}`:'';
const inp=(id,v='',t='text',x='')=>t==='date'?`<span class="date"><input id="${id}" type="text" value="${day_(v)}" placeholder="Pick a date" ${x}>${ic('cal','s')}</span>`:`<input id="${id}" type="${t}" value="${v}" ${x}>`;
const pick=(name,a,on=[],multi)=>`<div class="pick" data-pick="${name}" ${multi?'data-multi':''}>${a.map(o=>`<button type="button" aria-pressed="${on.includes(o)}" class="${on.includes(o)?'on':''}">${o}</button>`).join('')}</div>`;
const modal=(title,body,foot,cls='')=>`<div class="ov" role="dialog" aria-modal="true" aria-label="${title}"><div class="md ${cls}"><header><h2>${title}</h2><button class="ib" data-close aria-label="Close">${ic('x')}</button></header><div class="b">${body}</div>${foot?`<footer>${foot}</footer>`:''}</div></div>`;
const cancel=(t='Cancel')=>`<button class="btn grow" data-close>${t}</button>`;
let toastT;function toast(t){document.querySelector('.toast')?.remove();document.body.insertAdjacentHTML('beforeend',`<div class="toast" role="status">${ic('check')}<span>${t}</span></div>`);clearTimeout(toastT);toastT=setTimeout(()=>document.querySelector('.toast')?.remove(),4500)}
// One click handler for the shared controls: data-go (open a screen), data-close, data-toast, choice buttons.
document.addEventListener('click',e=>{const t=e.target.closest('button,a,[data-go]');
if(e.target.classList.contains('ov')||t?.hasAttribute('data-close')){location.hash=window.baseHash||'';return}
if(!t)return;const p=t.closest('[data-pick]');
if(p&&t.parentElement===p){if(!p.hasAttribute('data-multi'))p.querySelectorAll('button').forEach(b=>{if(b!==t){b.classList.remove('on');b.ariaPressed='false'}});t.classList.toggle('on',p.hasAttribute('data-multi')?undefined:true);t.ariaPressed=t.classList.contains('on');document.dispatchEvent(new CustomEvent('picked',{detail:{name:p.dataset.pick,value:t.textContent,on:t.classList.contains('on')}}))}
if(t.dataset.go){location.hash=t.dataset.go}
if(t.dataset.toast)toast(t.dataset.toast)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.ov'))location.hash=window.baseHash||''});
