export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method==='GET')return res.status(200).json({available:!!(process.env.RESEND_API_KEY&&process.env.ESTIMATE_FROM_EMAIL)});
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 if(!process.env.RESEND_API_KEY||!process.env.ESTIMATE_FROM_EMAIL)return res.status(503).json({error:'Online delivery is not available. Please call or use the email option.'});
 if(req.headers.origin && req.headers.origin!=='https://mggutters.com' && req.headers.origin!=='https://www.mggutters.com')return res.status(403).json({error:'Invalid origin'});
 const b=typeof req.body==='object'&&req.body||{};
 const clean=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
 const name=clean(b.name,100),phone=clean(b.phone,30),email=clean(b.email,254),zip=clean(b.zip,5),service=clean(b.service,100),details=clean(b.details,2000);
 const digits=phone.replace(/\D/g,'');
 if(b.website)return res.status(400).json({error:'Unable to submit request.'});
 if(!name||!(/^(1)?\d{10}$/.test(digits))||(email&&!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)))||!(/^\d{5}$/.test(zip))||!['Seamless gutter installation','Gutter cleaning','Gutter repair','Gutter guard installation','Downspout installation and repair','Not sure yet'].includes(service))return res.status(400).json({error:'Please check your contact details.'});
 try{
 const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.ESTIMATE_FROM_EMAIL,to:['Montoyasgeneralgutter@outlook.com'],...(email?{reply_to:email}:{}),subject:'New MG Gutters estimate request',text:['Name: '+name,'Phone: '+phone,'Email: '+(email||'Not provided'),'ZIP code: '+zip,'Service: '+service,'Details: '+details,...['utm_source','utm_medium','utm_campaign'].map(k=>k+': '+clean(b[k],100))].join('\n')})});
 if(!r.ok)return res.status(502).json({error:'Email delivery is unavailable. Please call or use the email option.'});
 return res.status(200).json({ok:true});
 }catch{return res.status(502).json({error:'Unable to deliver request. Please call or use the email option.'});}
}
