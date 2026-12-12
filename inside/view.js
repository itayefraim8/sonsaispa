const clock=document.querySelector('.now')
const local=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Tbilisi',hourCycle:'h23',hour:'2-digit',minute:'2-digit'})
function tick(){
 const time=local.format(new Date()), open=Number(time.slice(0,2))>=12
 clock.querySelector('bdi').textContent=time
 clock.querySelector('span').textContent=open?clock.dataset.open:clock.dataset.closed
 clock.classList.toggle('open',open)
}
tick()
setInterval(tick,10000)
document.addEventListener('visibilitychange',tick)
const rail=document.querySelector('#reviews')
if(rail){
 const quotes=rail.querySelectorAll('figure'), toggle=rail.querySelector('.pause')
 let current=0,auto=!matchMedia('(prefers-reduced-motion: reduce)').matches
 function slide(step){
   current=(current+step+quotes.length)%quotes.length
   quotes.forEach((q,i)=>q.hidden=i!==current)
   rail.querySelector('output').textContent=(current+1)+' / '+quotes.length
   toggle.textContent=auto?toggle.dataset.pause:toggle.dataset.play
 }
 slide(0)
 setInterval(()=>{if(auto&&!document.hidden&&!rail.matches(':hover,:focus-within'))slide(1)},7500)
 toggle.onclick=()=>{auto=!auto;slide(0);toggle.blur()}
 rail.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{auto=false;slide(+b.dataset.step)})
}
if(document.querySelector('#photo')){
 const dialog=document.querySelector('#photo'),pictures=[...document.querySelectorAll('.shots a')]
 let index=0,x
 function show(n){
   index=(n+pictures.length)%pictures.length
   const link=pictures[index]
   dialog.querySelector('img').referrerPolicy='no-referrer'
   dialog.querySelector('img').src=link.href
   dialog.querySelector('span').textContent=link.firstChild.alt
 }
 pictures.forEach((p,i)=>p.onclick=e=>{if(dialog.showModal){e.preventDefault();show(i);dialog.showModal()}})
 dialog.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>show(index+Number(b.dataset.step)))
 dialog.querySelector('.exit').onclick=()=>dialog.close()
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
 const dir=document.documentElement.dir==='rtl'?-1:1
 dialog.onkeydown=e=>{if(e.key==='ArrowRight')show(dir);if(e.key==='ArrowLeft')show(-dir)}
 dialog.ontouchstart=e=>x=e.touches[0].clientX
 dialog.ontouchend=e=>{let dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>50)show(dir*Math.sign(dx))}
}
