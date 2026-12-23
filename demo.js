// Only in the published demo: makes the parts around the new screens answer a click. Sample data, nothing is sent.
if(document.getElementById('app')&&typeof customers==='function'){
const F={q:'',t:'All types',l:'',c:'Anyone',vip:false},O={tab:'All',q:'',u:'All Users',t:'All Types'};
const later=n=>toast(n+' stays as it is today. This demo shows the new contractor screens.');
const rows=s=>[...document.querySelectorAll(s)];
function none(table,shown,text){table.parentElement.querySelector('.demo-none')?.remove();if(!shown)table.insertAdjacentHTML('afterend',`<p class="demo-none sub" style="padding:18px;text-align:center">${text}</p>`)}
function custFilter(){const tb=document.querySelector('.cu table');if(!tb)return;let n=0;rows('.cu tbody tr').forEach((tr,i)=>{const c=CUST[i],by=c[10]||'';
  const ok=(!F.q||c.slice(0,6).join(' ').toLowerCase().includes(F.q))&&(F.t==='All types'||(F.t==='Not set'?!c[6]:c[6]===F.t))&&(!F.l||c[5].toLowerCase().includes(F.l))&&(!F.vip||c[7])
   &&(F.c==='Anyone'||(F.c==='Not assigned'||F.c==='Never contacted'?!by:F.c==='Assigned today'?!!by:by.includes(F.c.split(' ')[0])||(by.startsWith('Done')&&F.c===D)));
  tr.hidden=!ok;n+=ok});none(tb,n,'No customers match these filters.')}
function custRestore(){const s=document.getElementById('cs');if(!s)return;s.value=F.q;document.getElementById('ft').value=F.t;document.getElementById('fl').value=F.l;document.getElementById('fc').value=F.c;
  const v=rows('.cu label').find(l=>l.textContent.includes('VIP only'));if(v)v.querySelector('input').checked=F.vip;custFilter()}
function taskFilter(){const tb=document.querySelector('table.ot');if(!tb)return;let n=0;rows('table.ot tbody tr').forEach((tr,i)=>{const t=OT[i];
  const ok=(O.tab==='All'||t[6]===O.tab)&&(!O.q||(t[0]+' '+t[1]).toLowerCase().includes(O.q))&&(O.u==='All Users'||t[2]===O.u)&&(O.t==='All Types'||t[4]===O.t);tr.hidden=!ok;n+=ok});none(tb,n,'No tasks here.')}
function taskRestore(){const m=document.getElementById('ot');if(!m)return;rows('#ot .seg button').forEach(b=>b.classList.toggle('on',b.firstChild.textContent.trim()===O.tab));
  m.querySelector('input[type=search]').value=O.q;const s=m.querySelectorAll('select');s[0].value=O.u;s[1].value=O.t;taskFilter()}
// Redrawing replaces the page, so the filters are put back after every draw.
F.t='School';F.l='nsw';
new MutationObserver(()=>{custRestore();taskRestore()}).observe(app,{childList:true});custRestore();taskRestore();
app.addEventListener('input',e=>{const t=e.target,v=t.value;
  if(t.id==='cs'){F.q=v.trim().toLowerCase();custFilter()}else if(t.id==='fl'){F.l=v.trim().toLowerCase();custFilter()}
  else if(t.closest('#ot')&&t.type==='search'){O.q=v.trim().toLowerCase();taskFilter()}});
app.addEventListener('change',e=>{const t=e.target;
  if(t.id==='ft'){F.t=t.value;custFilter()}else if(t.id==='fc'){F.c=t.value;custFilter()}
  else if(t.closest('.cu label')){const l=t.closest('label').textContent;if(l.includes('VIP only')){F.vip=t.checked;custFilter()}
    else if(l.includes('Select all')){sel.clear();if(t.checked)rows('.cu tbody tr').forEach((tr,i)=>{if(!tr.hidden)sel.add(i)});draw();rows('.cu label').find(x=>x.textContent.includes('Select all')).querySelector('input').checked=t.checked}}
  else if(t.closest('#ot')&&t.tagName==='SELECT'){const s=rows('#ot select');O.u=s[0].value;O.t=s[1].value;taskFilter()}
  else if(t.id==='rc'&&t.value!==D){t.value=D;toast('The sample report in this demo covers Daniel.')}
  else if(t.id==='rd'){toast('The sample report in this demo covers 9 February.')}});
// Capture phase: these are handled here only.
document.addEventListener('click',e=>{const a=e.target.closest('.side a');if(a){const n=a.title;if(!['Customers','Contractors','Tasks'].includes(n)){e.preventDefault();later(n)}return}
  const b=e.target.closest('button,svg');if(!b)return;const x=b.textContent.trim();
  if(b.closest('.top-h')){if(b.title==='Messages'){location.hash='tasks'}else if(x==='New')toast('The New menu stays as it is today.');return}
  if(b.closest('.md,.pop'))return;
  if(b.closest('.cu')){
    if(x==='Clear filters'){Object.assign(F,{q:'',t:'All types',l:'',c:'Anyone',vip:false});custRestore()}
    else if(x==='Mark VIP'||x==='Remove VIP'){if(!sel.size)return toast('Tick at least one customer.');sel.forEach(i=>CUST[i][7]=x==='Mark VIP'?'VIP':'');draw();toast(x==='Mark VIP'?`${sel.size} marked as VIP.`:`VIP removed from ${sel.size}.`)}
    else if(x.startsWith('Email ('))toast(sel.size?`Email to ${sel.size} customers is written on your existing email screen.`:'Tick at least one customer.');
    else if(x.startsWith('Merge ('))toast(sel.size>1?'Merging customers stays as it is today.':'Tick two or more customers to merge.');
    else if(x==='Sync from Shopify')toast('Customers are up to date.');
    else if(x==='New customer')later('Adding a customer');
    else if(b.tagName==='svg'&&b.parentElement.tagName==='SPAN'&&b.closest('tbody'))toast('View, edit and delete stay as they are today.');
    return}
  if(b.closest('#ot')){
    if(b.closest('.seg')){O.tab=b.firstChild.textContent.trim();taskRestore()}
    else if(x==='+ Chat'||x==='+ Assign Task')later('The Tasks page');
    else if(b.tagName==='svg'&&b.closest('tbody'))later('The Tasks page')}
},true);
// Dialog buttons that only showed a message now change the sample list too.
document.addEventListener('click',e=>{const b=e.target.closest('.md button');if(!b)return;const x=b.textContent.trim(),md=b.closest('.md');
  if(x==='Assign and release'){const c=md.querySelector('select')?.value.split(' ')[0]||'Daniel';sel.forEach(i=>{CUST[i][10]=c;CUST[i][11]='blue'})}
  else if(x==='Save type'){const n=md.querySelector('#nt')?.value.replace(/[<>&"]/g,'').trim(),t=n||md.querySelector('[data-pick=ty] .on')?.textContent;if(t)sel.forEach(i=>CUST[i][6]=t);F.t='All types'}
  else if(x==='Suspend now'){const c=CONS.find(c=>c[0]===(ctx.con||D));if(c){c[2]='Suspended';c[3]='red'}}},true);
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.textContent.trim()!=='Activate')return;const c=CONS.find(c=>c[0]===ctx.con);if(c){c[2]='Active';c[3]='green';setTimeout(draw)}},true);
}
