const menu=document.querySelector('#menu'),nav=document.querySelector('nav')
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
nav.onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
function art(id,bg,shapes){
 document.getElementById(id).innerHTML=`<svg viewBox="0 0 400 282" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="282" fill="${bg}"/><defs><pattern id="dots${id}" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#fff" opacity=".3"/></pattern></defs><rect width="400" height="282" fill="url(#dots${id})"/>${shapes}</svg>`
}
art('api','#263f96',repeat(3,i=>`<g transform="translate(200 ${190-i*52})" stroke="#142660" stroke-width="2"><path d="M-112 0v22L0 73l112-51V0Z" fill="#779aff"/><path d="M0 50v22l112-50V0Z" fill="#3750ac"/><path d="M-112 0 0-51 112 0 0 51Z" fill="${i===2?'#e7efff':'#aec9ff'}"/><path d="M-94 19l38 17" stroke-width="5"/><circle cx="-20" cy="53" r="4" fill="#ff8253"/></g>`)+`<text text-anchor="middle" font-family="monospace" font-size="35" font-weight="bold" fill="#233a84" transform="translate(200 95) skewX(-24)">{ API }</text>`)

art('flow','#c64424',`<g fill="none" stroke="#ffe3c0" stroke-width="3"><path d="M-4 141h404M132 141q20 0 20 20v40q0 20 20 20h58q20 0 20-20v-40q0-20 20-20M200 50v90"/></g><g fill="#ffeacf"><circle cx="200" cy="48" r="15"/><rect x="47" y="111" width="60" height="60" rx="10"/><path d="M200 100l41 41-41 41-41-41Z"/><circle cx="324" cy="141" r="32"/></g><path d="M308 141l11 11 21-23M61 133h32m-32 15h22" stroke="#bd4223" stroke-width="5" fill="none"/><circle cx="200" cy="221" r="19" fill="#392721"/><path d="M193 214l14 14m0-14-14 14" stroke="white" stroke-width="3"/>`)


art('mobile','#136966',`<circle fill="#77d8b3" cx="205" cy="157" r="108"/><g transform="rotate(-9 200 140)"><rect x="126" y="22" width="147" height="260" fill="#102d34" rx="22"/><rect x="133" y="30" width="133" height="244" fill="white" rx="16"/><path fill="#ddf5ed" d="M141 90h117v62H141z"/><path fill="#137567" d="M157 139v-6h8v-20l-8-2 42-17 43 17-8 2v20h8v6zm19-6h8v-20h-8zm18 0h10v-20h-10zm20 0h9v-20h-9z" fill-rule="evenodd"/><text x="145" y="73" font-family="Arial" font-size="18" font-weight="bold" fill="#153739">My events</text>${repeat(3,i=>`<g transform="translate(145 ${161+34*i})"><rect width="26" height="26" rx="6" fill="${['#f6bb73','#9fe5d7','#b9b8ff'][i]}"/><path stroke="#31555d" stroke-width="5" d="M35 8h67"/><path stroke="#aababe" stroke-width="4" d="M35 18h40"/></g>`)}</g><circle cx="283" cy="185" r="30" fill="#ffcb84"/><path d="m269 185 10 10 18-21" fill="none" stroke="#123c38" stroke-width="6"/>`)
art('photo','#2c214e',repeat(4,i=>`<g transform="translate(${i*100} 0)"><rect width="100" height="282" fill="${['#f4b993','#89cdf8','#fb8267','#312768'][i]}"/><circle cx="50" cy="${[140,62,132,81][i]}" r="30" fill="#fff0cb"/>${i===3?'<circle cx="62" cy="71" r="26" fill="#312768"/>':''}<path fill="#38256a" opacity=".5" d="M0 199 55 143 100 199V282H0Z"/><path fill="#201a42" d="M0 188 51 226 100 188V282H0Z"/><text x="50" y="257" font-family="monospace" font-size="12" text-anchor="middle" fill="white">${['MORNING','AFTERNOON','EVENING','NIGHT'][i]}</text></g>`))
const email=document.querySelector('#address').textContent;
document.querySelector('#copy').onclick=async function(){
 try{await navigator.clipboard.writeText(email);this.textContent='Copied ✓'}catch{this.textContent='Select the email above to copy'}
 setTimeout(()=>this.textContent='Copy email',2500)
}
document.querySelector('#message').onsubmit=function(e){
 e.preventDefault()
 const data=new FormData(this),enc=encodeURIComponent;
 location.href='mailto:'+email+'?subject='+enc(data.get('subject'))+'&body='+enc(data.get('body')+'\n\n'+data.get('sender')+'\n'+data.get('email'))
 this.querySelector('.hint').textContent='If your email app didn’t open, copy my email address and send your message directly.'
}
