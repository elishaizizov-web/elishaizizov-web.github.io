(() => {
 for (const form of document.querySelectorAll('form.signup')) {
 const email=form.elements.email, button=form.querySelector('button'), status=form.querySelector('[role=status]');
 const label=button.textContent;
 form.noValidate=true;
 button.disabled=false;
 form.addEventListener('submit',async e=>{
   e.preventDefault();
   if(button.disabled)return;
   status.className='error';
   email.value=email.value.trim();
   if(!email.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)){
     status.textContent=email.value?'Bitte prüfe deine E-Mail-Adresse.':'Bitte gib deine E-Mail-Adresse ein.';
     email.setAttribute('aria-invalid','true'); email.focus();return;
   }
   email.removeAttribute('aria-invalid');
   button.disabled=true;button.textContent='Wird gesendet …';status.textContent='';
   try{
     const response=await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:email.value,website:form.elements.website.value}),signal:AbortSignal.timeout(15000)});
     if(response.status===422){
       status.textContent='Brevo konnte die Anmeldung nicht bestätigen. Bitte prüfe deine Adresse und dein Postfach.';
       return;
     }
     if(!response.ok || !(await response.json()).sent)throw Error();
     form.reset();status.className='';
     status.textContent='Fast geschafft. Bitte bestätige deine Anmeldung in deinem Postfach.';
   }catch{
     status.textContent='Die Anmeldung ist gerade nicht möglich. Bitte versuche es später erneut.';
   }finally{
     button.disabled=false;button.textContent=label;status.focus();
   }
 });
 }
})();
