const form=document.querySelector('#pair')
const he=document.documentElement.lang==='he'
function refresh(){
  const [one,two,duration]=[...form.querySelectorAll('select')].map(x=>x.selectedOptions[0])
  const amount=x=>Number(x.dataset['gel'+duration.value])
  const total=amount(one)+amount(two)
  form.querySelector('output').textContent=he?'סה״כ לשניכם '+total+' לארי':'Total for two · '+total+' GEL'
  const names=[one,two].map(x=>x.textContent).join(' + ')
  const msg=he?'שלום SONSAI, נשמח להזמין חדר זוגי באותה שעה. בחרנו '+names+', '+duration.value+' דקות לכל אחד, סך הכול '+total+' לארי. האם יש מקום?':'Hello SONSAI, could we reserve two beds in the same room at the same time? '+names+', '+duration.value+' min each, '+total+' GEL in total. What times are available?'
  const link=form.querySelector('.book')
  link.href='https://wa.me/995555397698?text='+encodeURIComponent(msg)
  link.dataset.minutes=duration.value
  link.dataset.price=total
  link.dataset.treatment=one.value+'+'+two.value
}
form.addEventListener('change',refresh)
form.addEventListener('submit',e=>e.preventDefault())
refresh()
form.hidden=false
