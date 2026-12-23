const endpoint='https://a77a2a6e.sibforms.com/serve/MUIFAAPEAoGBAQh3piaWo4kBgGu3nzjn7HsMETshFo0sws9SPpxh0QTOcMT2XBTJIkqMctTnMUPGM8SGrdlotfWKTC9ndAlO8FQBUOWVRgb1xmb_QAuJc_c9uTrHwiYY0tfZI1zPTSgU5bqI9NfUIOTXs-ik4AxK9mgj1AVen1gRr2568C_EFUrfFJnTSglZauXQe9f7rBN3FqvL2A==?isAjax=1';
module.exports = async function newsletter(req,res){
 res.setHeader('Cache-Control','no-store');
 const fail=code=>res.status(code).json({sent:false});
 if(req.method!=='POST')return fail(405);
 if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return fail(415);
 if(req.headers.origin && !['https://'+req.headers.host,'http://'+req.headers.host].includes(req.headers.origin))return fail(403);
 if(req.body?.website)return fail(400);
 const email=req.body?.email;
 if(typeof email!=='string'||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return fail(400);
 const body=new FormData();
 body.set('EMAIL',email);
 body.set('email_address_check','');
 body.set('locale','de');
 try {
   const result=await fetch(endpoint,{method:'POST',body,signal:AbortSignal.timeout(11000),redirect:'error'});
   if(!result.ok)return fail(502);
   const answer=await result.json();
   if(answer.success!==true)return fail(422);
   return res.status(200).json({sent:true});
 }catch{return fail(502)}
};
