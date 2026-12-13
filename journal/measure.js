// Set only after verifying the web stream for sonsaispa.com. An empty ID makes no Google requests.
const measurementId = ''
const language=document.documentElement.lang
const journal=!!document.querySelector('script[src="/journal/measure.js"]')
let active=false
const queue=window.dataLayer ||= []
function send(){ queue.push(arguments) }
function event(name,values){
  if(journal)queue.push({event:name,...values})
  if(active)send('event',name,values)
}
document.addEventListener('click',e=>{
  const target=e.target.closest?.('[data-book-btn],a[href^="https://wa.me/995555397698"]')
  if(!target)return
  const attrs=target.dataset
  const stats={language,placement:attrs.radioGroup?'treatment':target.closest('#pair')?'couple_calculator':journal?'journal':target.classList.contains('wa-float')?'floating':'footer'}
  if(journal&&attrs.minutes)Object.assign(stats,{treatment:attrs.treatment,duration_minutes:Number(attrs.minutes),price_gel:Number(attrs.price)})
  // On menu pages the original booking handler has already queued the exact selection.
  if(!journal&&attrs.radioGroup){
    const last=queue.slice(-8).reverse().find(x=>x?.event==='whatsapp_click'&&x.treatment===attrs.treatmentKey)
    if(last)Object.assign(stats,{treatment:last.treatment,duration_minutes:last.duration_minutes,price_gel:last.price_gel})
  }
  event('whatsapp_click',stats)
})
function enable(){
 if(active)return
 active=true
 const url=new URL(location.origin+location.pathname)
 const params=new URL(location.href).searchParams
 for(const k of ['utm_source','utm_medium','utm_campaign']){
   const v=params.get(k)
   if(v&&/^[a-z][a-z0-9_-]{0,44}$/i.test(v))url.searchParams.set(k,v)
 }
 let ref=''
 try{ref=new URL(document.referrer).origin+'/'}catch{}
 window['ga-disable-'+measurementId]=false
 send('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'})
 send('js',new Date())
 send('config',measurementId,{page_location:url.href,page_referrer:ref,site_language:language,allow_google_signals:false,allow_ad_personalization_signals:false})
 const script=document.createElement('script')
 script.async=true
 script.referrerPolicy='origin'
 script.src='https://www.googletagmanager.com/gtag/js?id='+measurementId
 document.head.append(script)
}
function settings(){
 const key='sonsai-analytics-v1'
 const [notice,yes,no,settings]=({
 he:['לאפשר ל־Google Analytics להשתמש בעוגיות למדידת ביקורים ובחירת טיפולים?','לאפשר','לסרב','הגדרות מדידה'],
 ru:['Разрешить Google Analytics использовать файлы cookie для анализа посещений и выбора массажа?','Разрешить','Отклонить','Настройки аналитики'],
 ka:['დავუშვათ Google Analytics-ის ქუქიები ვიზიტებისა და პროცედურების არჩევის გასაანალიზებლად?','დაშვება','უარი','ანალიტიკის პარამეტრები'],
 tr:['Ziyaretleri ve masaj seçimlerini ölçmek için Google Analytics çerezlerine izin veriyor musunuz?','İzin ver','Reddet','Analiz ayarları'],
 th:['อนุญาตให้ Google Analytics ใช้คุกกี้เพื่อวัดการเข้าชมและการเลือกบริการนวดหรือไม่','อนุญาต','ปฏิเสธ','ตั้งค่าการวิเคราะห์'],
 zh:['允许 Google Analytics 使用 Cookie 来统计访问量和按摩项目选择吗？','允许','拒绝','分析设置']
 })[language]||['Allow Google Analytics cookies to measure visits and treatment choices?','Allow','Decline','Analytics settings']
 const box=document.createElement('section'),panel=document.createElement('div')
 box.style.cssText='padding:14px 12px 36px;text-align:center;background:#110e0a;color:#ffedcf;font:16px/1.55 system-ui'
 function button(parent,label,click){
  const el=document.createElement('button')
  el.type='button';el.textContent=label
  el.style.cssText='display:inline-block;margin:5px;padding:9px 15px;font:inherit;background:#221c15;border:1px solid #bca06d;color:#ffe5b4;cursor:pointer;border-radius:12px'
  el.onclick=click;parent.append(el)
  return el
 }
 const toggle=button(box,settings,()=>{panel.hidden=false;toggle.hidden=true;ok.focus()})
 const line=document.createElement('p')
 line.textContent=notice;panel.append(line)
 const policy=document.createElement('a')
 policy.href='https://policies.google.com/technologies/partner-sites'
 policy.textContent='Google · Privacy';policy.style.cssText='display:block;color:#efcf93;text-decoration:none';panel.append(policy)
 function choose(value){
  try{localStorage.setItem(key,value)}catch{}
  panel.hidden=true;toggle.hidden=false
  if(value==='yes')enable()
  else if(active){
   send('consent','update',{analytics_storage:'denied'})
   window['ga-disable-'+measurementId]=true;active=false
   for(const cookie of document.cookie.split(';')){
    const name=cookie.trim().split('=')[0]
    if(name==='_ga'||name==='_ga_'+measurementId.slice(2)){
     for(const domain of ['',';domain=sonsaispa.com'])document.cookie=name+'=; Max-Age=0; path=/'+domain
    }
   }
  }
 }
 const ok=button(panel,yes,()=>choose('yes'))
 button(panel,no,()=>choose('no'))
 box.append(panel);document.body.append(box)
 let pref
 try{pref=localStorage.getItem(key)}catch{}
 panel.hidden=!!pref;toggle.hidden=!pref
 if(pref==='yes')enable()
}
if(/^G-[A-Z0-9]{6,15}$/.test(measurementId)&&location.hostname==='sonsaispa.com')settings()
