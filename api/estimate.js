export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 if(!process.env.RESEND_API_KEY||!process.env.ESTIMATE_FROM_EMAIL)return res.status(503).json({error:'Online delivery is not available. Please call or use the email option.'});
 const b=typeof req.body==='object'&&req.body||{};
 const clean=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
 const name=clean(b.name,100),phone=clean(b.phone,30),email=clean(b.email,254),zip=clean(b.zip,5),service=clean(b.service,100),details=clean(b.details,2000);
 const digits=phone.replace(/\D/g,'');
 if(b.website)return res.status(400).json({error:'Unable to submit request.'});
 if(!name||!(/^(1)?\d{10}$/.test(digits))||!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))||!(/^\d{5}$/.test(zip))||!service)return res.status(400).json({error:'Please check your contact details.'});
 try{
 const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.ESTIMATE_FROM_EMAIL,to:['Montoyasgeneralgutter@outlook.com'],reply_to:email,subject:'New MG Gutters estimate request',text:[name,phone,email,zip,service,details].join('\n')})});
 if(!r.ok)return res.status(502).json({error:'Email delivery is unavailable. Please call or use the email option.'});
 return res.status(200).json({ok:true});
 }catch{return res.status(502).json({error:'Unable to deliver request. Please call or use the email option.'});}
}
