const toggle=document.querySelector('.nav-toggle'), nav=document.querySelector('nav');
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{toggle.setAttribute('aria-expanded','false');nav.classList.remove('open')}));
const tabs=[...document.querySelectorAll('.tab')], dishes=[...document.querySelectorAll('.dish')];
tabs.forEach(tab=>tab.addEventListener('click',()=>{tabs.forEach(b=>{b.classList.toggle('active',b===tab);b.setAttribute('aria-pressed',String(b===tab))});dishes.forEach(dish=>{dish.hidden=tab.dataset.filter!=='all'&&dish.dataset.type!==tab.dataset.filter})}));
function updateHours(){const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(p=>[p.type,p.value]));const h=Number(parts.hour)+Number(parts.minute)/60;const close=['Sat','Sun'].includes(parts.weekday)?16:17;const opened=parts.weekday!=='Tue'&&h>=8&&h<close;document.querySelector('#open-status').textContent=opened?'● Usually open now':'● Usually closed now';}
updateHours();setInterval(updateHours,60000);
