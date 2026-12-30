const spanish=!location.pathname.startsWith('/en')&&document.documentElement.lang.startsWith('es');
const dialog=document.createElement('dialog');dialog.className='axr-dialog';dialog.setAttribute('aria-labelledby','axr-contact-title');
dialog.innerHTML=`<button class="axr-dialog-close" type="button" aria-label="${spanish?'Cerrar':'Close'}">×</button><small>AXR / AIR RACE SERIES</small><h2 id="axr-contact-title">${spanish?'Tu ciudad.<br>El siguiente circuito.':'Your city.<br>The next race track.'}</h2><p>${spanish?'Cuéntanos tu idea para una sede, una colaboración o una experiencia aérea.':'Tell us about your host city, partnership or aviation project.'}</p><form><label>${spanish?'Nombre':'Name'}<input name="name" required autocomplete="name" maxlength="120"></label><label>Email<input type="email" name="email" required autocomplete="email" maxlength="200"></label><label>${spanish?'Tu proyecto':'Your project'}<textarea name="message" rows="3" required maxlength="2000"></textarea></label><button type="submit">${spanish?'Preparar solicitud ↗':'Prepare request ↗'}</button><p>${spanish?'Vista previa: este formulario no envía información.':'Preview: this form does not send information.'}</p><p role="status" hidden></p></form>`;
document.body.append(dialog);dialog.querySelector('.axr-dialog-close').addEventListener('click',()=>dialog.close());
document.addEventListener('click',event=>{
 const link=event.target.closest('a');if(!link)return;
 const href=link.getAttribute('href')||'';
 if(link.hasAttribute('data-axr-contact')||href.endsWith('.pdf')){event.preventDefault();event.stopImmediatePropagation();dialog.showModal();}
 if(/youtube\.com|youtu\.be|vimeo\.com/.test(href)){event.preventDefault();event.stopImmediatePropagation();dialog.showModal();}
},true);
document.addEventListener('submit',event=>{
 if(!(event.target instanceof HTMLFormElement)||event.target.id==='nmForm')return;
 event.preventDefault();event.stopImmediatePropagation();
 let status=event.target.querySelector('[role=status]');
 if(!status){status=document.createElement('p');status.setAttribute('role','status');status.className='axr-demo-status';event.target.append(status);}
 status.hidden=false;status.textContent=spanish?'Solicitud preparada. Esta demostración no envía datos.':'Request prepared. This demonstration does not send data.';
},true);
for(const link of document.querySelectorAll('a[href$=".pdf"]')){link.setAttribute('data-axr-contact','');link.setAttribute('href','#axr-contact');link.removeAttribute('download');}
