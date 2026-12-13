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

// Present the existing translated hours and contact links in the footer.
function styleSpaFooter(){
  const footer=document.querySelector('footer.lux-footer')
  if(!footer) return
  const icons=[
    '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
    '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    '<path d="m3 10 18-7-7 18-3-8Z"/>',
    '<path d="M4 17a9 9 0 1 1 3 3l-5 2Z"/><path d="M8 8q1 7 8 8M8 8l2 2m6 6-2-2"/>',
    '<path d="M3 4 7 2l3 6-2 2q2 4 6 6l2-2 6 3-2 4C12 23 1 12 3 4Z"/>'
  ]
  function icon(i){
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
    svg.setAttribute('viewBox','0 0 24 24')
    svg.setAttribute('aria-hidden','true')
    svg.setAttribute('width','24')
    svg.setAttribute('height','24')
    svg.setAttribute('fill','none')
    svg.setAttribute('stroke','currentColor')
    svg.setAttribute('stroke-width','1.5')
    svg.setAttribute('stroke-linecap','round')
    svg.setAttribute('stroke-linejoin','round')
    svg.innerHTML=icons[i]
    return svg
  }
  footer.querySelectorAll('.lux-footer__title .icon').forEach((el,i)=>el.replaceWith(icon(i)))
  const rows=footer.querySelectorAll('p[data-i18n^="footer.hours."]')
  rows.forEach(row=>{
    const parts=row.textContent.trim().match(/^(.+?)[:：]?\s*(\d\d:\d\d)\s*[–—-]\s*(\d\d:\d\d)$/)
    if(!parts) return
    const day=document.createElement('span'), time=document.createElement('bdi')
    day.textContent=parts[1].trim()
    time.dir='ltr'
    time.textContent=parts[2]+' – '+parts[3]
    row.replaceChildren(day,time)
    row.classList.add('spa-day')
  })
  const weekday=new Intl.DateTimeFormat('en-US',{weekday:'short',timeZone:'Asia/Tbilisi'})
  function today(){
    const key='footer.hours.'+weekday.format(new Date()).toLowerCase()
    rows.forEach(row=>{
      if(row.dataset.i18n===key)row.setAttribute('aria-current','date')
      else row.removeAttribute('aria-current')
    })
  }
  today()
  setInterval(today,30000)
  document.addEventListener('visibilitychange',today)
  const map=footer.querySelector('.lux-footer__map')
  if(!map) return
  const links=[...map.parentElement.querySelectorAll('p a')]
  if(links.length!==3) return
  map.nextElementSibling.classList.add('spa-address')
  const actions=document.createElement('div')
  actions.className='spa-contact'
  const wrappers=new Set(links.map(link=>link.parentElement))
  links.forEach((link,i)=>{
    const label=document.createElement('span')
    label.textContent=link.textContent.trim()
    link.replaceChildren(icon(i+2),label)
    actions.append(link)
  })
  map.parentElement.append(actions)
  wrappers.forEach(p=>p.remove())
}
window.addEventListener('DOMContentLoaded',styleSpaFooter,{once:true})

import "/journal/measure.js"
