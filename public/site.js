const form=document.getElementById('quote');
const status=document.getElementById('formstatus');
const serviceNames={'seamless-gutters':'Seamless gutter installation','gutter-cleaning':'Gutter cleaning','leaf-guards':'Gutter guard installation','downspouts':'Downspout installation and repair'};
const params=new URLSearchParams(location.search);
if(form&&serviceNames[params.get('service')])form.elements.service.value=serviceNames[params.get('service')];
const campaign={};
for(const key of ['utm_source','utm_medium','utm_campaign']){
 const value=params.get(key);if(value&&/^[a-zA-Z0-9._ -]{1,100}$/.test(value))campaign[key]=value;
}
try{const saved=JSON.parse(sessionStorage.getItem('mg_campaign')||'{}');Object.assign(saved,campaign);sessionStorage.setItem('mg_campaign',JSON.stringify(saved));Object.assign(campaign,saved);}catch{}
function track(event,detail){window.dataLayer=window.dataLayer||[];window.dataLayer.push({event,...detail});}
document.addEventListener('click',event=>{const a=event.target.closest('a');if(!a)return;if(a.protocol==='tel:')track('phone_click',{});else if(a.protocol==='sms:')track('sms_click',{});else if(a.protocol==='mailto:')track('email_click',{});else if(a.hash==='#estimate')track('estimate_cta_click',{});});
let available=null;
const submit=document.getElementById('quote-submit');
if(form){fetch('/api/estimate',{cache:'no-store'}).then(r=>r.json()).then(r=>{available=r.available===true;if(!available){submit.textContent='Prepare email request ↗';status.textContent='You can send your request from your email app or call us directly.';}}).catch(()=>{available=false;submit.textContent='Prepare email request ↗';status.textContent='Send an email request or call us directly.';});}
function getDetails(){const d=Object.fromEntries(new FormData(form));delete d.website;return {...d,...campaign};}
function emailDraft(){
 const d=getDetails();
 const body=encodeURIComponent(Object.entries(d).map(([k,v])=>k+': '+v).join('\n'));
 status.textContent='Your email draft is ready. Please send it in your email app, or call (713) 282-0395.';
 track('estimate_email_draft',{});
 location.href='mailto:contact@mggutters.com?subject=MG%20Gutters%20estimate%20request&body='+body;
}
function valid(){if(form.elements.website.value)return false;if(!form.reportValidity())return false;const d=getDetails();if(!/^(1)?\d{10}$/.test(d.phone.replace(/\D/g,''))){status.textContent='Please enter a valid US phone number.';form.elements.phone.focus();return false;}return true;}
document.getElementById('emailfallback')?.addEventListener('click',()=>{if(valid())emailDraft();});
form?.addEventListener('submit',async event=>{
 event.preventDefault();if(!valid())return;
 if(available===false){emailDraft();return;}
 const d={...getDetails(),website:form.elements.website.value};
 submit.disabled=true;status.textContent='Sending your request…';
 try{
 const response=await fetch('/api/estimate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});
 const result=await response.json();if(!response.ok||!result.ok)throw Error(result.error||'Unable to deliver request.');
 track('generate_lead',{method:'estimate_form'});status.textContent='Thank you! Your estimate request has been accepted for delivery.';form.reset();
 }catch{status.textContent='Online delivery is unavailable. Send an email request below or call (713) 282-0395.';available=false;submit.textContent='Prepare email request ↗';}
 finally{submit.disabled=false;}
});
const viewer=document.getElementById('photoViewer');
if(viewer&&typeof viewer.showModal==='function'){
 let previous;
 document.querySelectorAll('.gallery-link').forEach(a=>a.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();previous=a;const pic=new Image();pic.alt=a.querySelector('img').alt;pic.src=a.href;
  viewer.querySelector('.photo-frame').replaceChildren(pic);viewer.querySelector('p').textContent=pic.alt;viewer.showModal();
 }));
 viewer.querySelector('.photo-close').addEventListener('click',()=>viewer.close());
 viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close();});
 viewer.addEventListener('close',()=>{viewer.querySelector('.photo-frame').replaceChildren();previous?.focus();});
}

for(const comparison of document.querySelectorAll('.comparison')){const range=comparison.querySelector('input[type=range]');if(!range)continue;const update=()=>comparison.style.setProperty('--before',range.value+'%');range.addEventListener('input',update);for(const button of comparison.querySelectorAll('[data-compare]'))button.addEventListener('click',()=>{range.value=button.dataset.compare;update()});update();}

for(const comparison of document.querySelectorAll('.comparison')){const stage=comparison.querySelector('.comparison-stage'),handle=comparison.querySelector('.comparison-divider'),range=comparison.querySelector('input[type=range]');if(!stage||!handle||!range)continue;const drag=e=>{const box=stage.getBoundingClientRect();range.value=Math.max(25,Math.min(75,Math.round((e.clientX-box.left)/box.width*100)));range.dispatchEvent(new Event('input'));};handle.addEventListener('pointerdown',e=>{e.preventDefault();handle.setPointerCapture(e.pointerId);drag(e)});handle.addEventListener('pointermove',e=>{if(handle.hasPointerCapture(e.pointerId))drag(e)});}
