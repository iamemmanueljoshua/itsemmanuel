const $=id=>document.getElementById(id);
const menu=$('menu');
function closeNav(){menu.setAttribute('aria-expanded','false')}
menu.onclick=()=>menu.setAttribute('aria-expanded',menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!menu.contains(e.target))closeNav()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeNav();menu.focus()}});
document.querySelector('nav').onfocusout=e=>{if(!e.currentTarget.contains(e.relatedTarget))closeNav()};
if($('wave')){
const wave=$('wave'),play=$('play'),rate=$('rate'),line=$('line'),clock=$('clock')
const text=line.textContent
function draw(){
 const n=innerWidth<=900?107:145;
 let bars=''
 for(let i=0;i<n;i++){
 let u=i/(n-1),x=2+664*u,amp=0
 for(let [q,h,d] of [[.07,24,.028],[.145,45,.023],[.21,26,.028],[.313,56,.038],[.385,65,.044],[.462,25,.016],[.56,39,.034],[.62,27,.025],[.745,54,.04],[.82,32,.026],[.92,18,.026]])amp+=h*Math.exp(-(((u-q)/d)**2))
 const v=2+amp*(.28+.56*Math.abs(Math.sin(i*5.38+.8))+.19*Math.cos(i*.74))
 bars+='<rect x="'+x+'" y="'+(75-v)+'" width="'+(n===107?3.8:2.9)+'" height="'+(2*v)+'" rx="1.5"/>'
 }
 wave.innerHTML='<defs><clipPath id="played"><rect id="meter" width="306" height="150"/></clipPath><g id="bars">'+bars+'</g></defs><use href="#bars" fill="#767676"/><use href="#bars" clip-path="url(#played)" fill="white"/><g id="needle" transform="translate(306)" fill="#ff4037"><rect y="3" width="3" height="144"/><circle cy="6" r="5"/></g>'
}
draw();matchMedia('(max-width:900px)').onchange=draw
let speed=1.25,active=false,speech,frame
function stop(){
 active=false;cancelAnimationFrame(frame);play.textContent='▶';play.setAttribute('aria-label','Play sample')
}
function highlight(index){
 const end=text.indexOf(' ',index)
 line.replaceChildren(text.slice(0,index),Object.assign(document.createElement('u'),{textContent:text.slice(index,end<0?undefined:end)}),end<0?'':text.slice(end))
}
function demo(){
 if(active){stop();window.speechSynthesis?.cancel();return}
 active=true;play.textContent='Ⅱ';play.setAttribute('aria-label','Stop sample')
 speech=null;const start=performance.now(),duration=3200/speed
 let hasBoundary=false
 function tick(){
 if(!active)return
 const t=Math.min(1,(performance.now()-start)/duration)
 const x=666*t
 $('meter').setAttribute('width',x);$('needle').setAttribute('transform','translate('+x+')')
 clock.textContent='04:3'+(4+Math.floor(t*3))
 if(!hasBoundary)highlight([0,3,9,13,19,23,27,31][Math.min(7,Math.floor(t*8))])
 if(t<1)frame=requestAnimationFrame(tick);else if(!speech)stop()
 }
 frame=requestAnimationFrame(tick)
 if(!window.speechSynthesis){speech=null;return}
 speech=new SpeechSynthesisUtterance(text);speech.lang='en-US';speech.rate=speed
 speech.onboundary=e=>{if(e.target===speech&&e.name==='word'&&active){hasBoundary=true;highlight(e.charIndex)}}
 speech.onend=speech.onerror=e=>{if(e.target!==speech||!active)return;if(e.type==='error'){speech=null;if(performance.now()-start>=duration)stop()}else stop()}
 speechSynthesis.speak(speech)
}
play.onclick=demo
rate.onclick=()=>{if(active)demo();speed=speed===1?1.25:speed===1.25?1.5:1;rate.textContent=speed+'×'}
window.addEventListener('pagehide',()=>{if(active)demo()})

}const theme=$('theme')
const appearance=$('appearance')
appearance?.addEventListener('click',()=>theme.click())
function applyTheme(enabled){
 appearance?.setAttribute('aria-label',enabled?'Switch to light mode':'Switch to dark mode')
 document.documentElement.classList.toggle('dark',enabled)
 theme.setAttribute('aria-pressed',String(enabled))
}
try{applyTheme(localStorage.getItem('ejTheme')==='dark')}catch{}
theme.onclick=()=>{
 applyTheme(!document.documentElement.classList.contains('dark'))
 try{localStorage.setItem('ejTheme',document.documentElement.classList.contains('dark')?'dark':'default')}catch{}
}
function legacyLink(){
 if(!document.querySelector('.intro'))return
 const page=new Map([['#publications','research'],['#projects','projects'],['#writing','writing'],['#press','press'],['#experience','experience']]).get(location.hash)
 if(page)location.replace(page+'.html')
}
legacyLink()
window.addEventListener('hashchange',legacyLink)
