const form=document.getElementById('quote');
const status=document.getElementById('formstatus');
function emailDraft(){
 const d=new FormData(form);d.delete('website');
 const body=encodeURIComponent([...d.entries()].map(([k,v])=>k+': '+v).join('\n'));
 status.textContent='Your email draft is ready. Please send it in your email app, or call (610) 772-0808.';
 location.href='mailto:Montoyasgeneralgutter@outlook.com?subject=MG%20Gutters%20estimate%20request&body='+body;
}
document.getElementById('emailfallback')?.addEventListener('click',()=>{if(form.reportValidity())emailDraft();});
form?.addEventListener('submit',async event=>{
 event.preventDefault();
 const d=Object.fromEntries(new FormData(form));
 if(!/^(1)?\d{10}$/.test(d.phone.replace(/\D/g,''))){status.textContent='Please enter a valid US phone number.';return;}
 const button=form.querySelector('[type=submit]');button.disabled=true;status.textContent='Sending your request…';
 try{
 const response=await fetch('/api/estimate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});
 const result=await response.json();if(!response.ok||!result.ok)throw Error(result.error||'Unable to deliver request.');
 status.textContent='Thank you! Your estimate request has been delivered.';form.reset();
 }catch{status.textContent='Online delivery is unavailable. Use the email option below or call (610) 772-0808.';}
 finally{button.disabled=false;}
});
