(()=>{
const $=id=>document.getElementById(id),nav=$('links'),menu=$('menu')
const english=document.documentElement.lang==='en',story=!$('app'),body=document.body
const version=location.pathname.match(/0\.\d+\.\d+/)?.[0]||new URLSearchParams(location.search).get('v')||'0.3.2'
if(story){
 for(const css of ['launch','waste','depot']){
 const link=document.createElement('link');link.rel='stylesheet';link.href='css/'+css+'.css';document.head.append(link)
 }
 body.classList.add('depot','waste','launch','records')
 body.dataset.page=location.pathname.split('/').pop().split('.')[0]
 const foot=document.querySelector('footer .wrap')
 if(foot&&!foot.querySelector('.minecraft-notice')){
 let legal=document.createElement('span');legal.className='minecraft-notice';legal.textContent=english?'Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.':'非 Minecraft 官方產品，未經 Mojang 或 Microsoft 核可或與其關聯';foot.append(legal)
 }
}
window.mountMast=(c)=>{
 const main=document.querySelector('.brand'),bar=document.querySelector('.topline nav')
 main.innerHTML='<span class="badge"><img src="launch/units/iron_mecha_core.webp" alt=""></span><span>'+(english?'I Am Giant and Proud':'我是巨人我驕傲')+'<small>'+(english?'Wiki':'機甲百科')+'　'+version+'</small></span>'
 if(version!=='0.3.2')return
 const sections=english?[['home','Home'],['start','Guide'],['frames','Mechas'],['monsters','Titans'],['recipes','Crafting'],['versions','Updates']]:[['home','出擊坪'],['start','怎麼上機'],['frames','機甲'],['monsters','巨獸'],['recipes','合成表'],['versions','更新']]
 bar.innerHTML=sections.map(([k,n])=>'<a href="'+(k==='versions'?'versions.html':k==='monsters'?'giants.html':(story?'index.html':'')+'#'+k)+'" '+(c===k?'aria-current="page"':'')+'>'+n+'</a>').join('')+'<a href="https://www.curseforge.com/minecraft/mc-mods/i-am-giant-and-proud">'+(english?'Download':'下載')+'</a>'
 if(english){
 document.querySelector('.find span').textContent='Search'
 document.querySelector('.find').ariaLabel='Search wiki';menu.ariaLabel='Contents'
 document.querySelector('.skip').textContent='Skip to content';bar.ariaLabel='Main navigation'
 nav.innerHTML=[['index.html','Home'],['index.html#start','Boarding guide'],['index.html#frames','Mechas'],['index.html#monsters','Titans'],['index.html#gear','Equipment'],['index.html#recipes','Recipes'],['index.html#carrier','Living carrier'],['index.html#bases','Facilities'],['index.html#combos','Combinations'],['index.html#goals','Advancements'],['versions.html','繁體中文'],['archive.html','Archives']].map(([url,n])=>'<a href="'+url+'">'+n+'</a>').join('')
 document.querySelectorAll('footer a').forEach((a,i)=>a.textContent=['Showcase','Archives','License','CurseForge ↗'][i]||a.textContent)
 }
}
if(story)window.mountMast()
const lang=document.createElement('a')
lang.className='language';lang.href=english?'versions.html':'changes-en.html';lang.textContent=english?'中文':'EN';lang.setAttribute('aria-label',english?'繁體中文':'English release notes');menu.before(lang)
nav.insertAdjacentHTML('beforeend','<a href="https://www.curseforge.com/minecraft/mc-mods/i-am-giant-and-proud">'+(english?'Download':'下載')+'</a>')
if(!english)nav.insertAdjacentHTML('afterbegin','<a href="giants.html">巨獸圖鑑</a> <a href="true_form.html">克蘇魯・真身攻略</a> <a href="arena.html">開戰哨與競技場</a> <a href="facilities.html">設施</a> <a href="refit.html">換裝與座艙</a> <a href="turtle.html">巨龜內部</a>')
if(!english)nav.insertAdjacentHTML('beforeend','<a href="changes-en.html" lang="en">English</a>')
const stills={"../assets/curseforge/i-am-giant-and-proud/0.2.11/00-giant.gif":"launch/stocks/0.2.11-00-giant.webp","../assets/curseforge/i-am-giant-and-proud/0.2.11/05-chicks.gif":"launch/stocks/0.2.11-05-chicks.webp","../assets/curseforge/i-am-giant-and-proud/0.2.11/02-movement.gif":"launch/stocks/0.2.11-02-movement.webp","../assets/curseforge/i-am-giant-and-proud/0.2.11/01-cockpit.gif":"launch/stocks/0.2.11-01-cockpit.webp","../assets/curseforge/i-am-giant-and-proud/0.2.11/03-rack.gif":"launch/stocks/0.2.11-03-rack.webp","../assets/curseforge/i-am-giant-and-proud/0.2.11/04-abyss.gif":"launch/stocks/0.2.11-04-abyss.webp","../assets/curseforge/i-am-giant-and-proud/0.3.0/00-giants.gif":"launch/stocks/0.3.0-00-giants.webp","../assets/curseforge/i-am-giant-and-proud/0.3.0/01-cockpit.gif":"launch/stocks/0.3.0-01-cockpit.webp","../assets/curseforge/i-am-giant-and-proud/0.3.0/02-crossfire.gif":"launch/stocks/0.3.0-02-crossfire.webp","../assets/curseforge/i-am-giant-and-proud/0.3.0/03-faultline.gif":"launch/stocks/0.3.0-03-faultline.webp","../assets/curseforge/i-am-giant-and-proud/0.3.0/04-blades.gif":"launch/stocks/0.3.0-04-blades.webp","../assets/curseforge/i-am-giant-and-proud/0.3.0/05-apocalypse.gif":"launch/stocks/0.3.0-05-apocalypse.webp","../assets/curseforge/i-am-giant-and-proud/0.3.0/06-titans.gif":"launch/stocks/0.3.0-06-titans.webp","../assets/curseforge/i-am-giant-and-proud/0.3.0/07-hangar.gif":"launch/stocks/0.3.0-07-hangar.webp","display/0.3.2/facility_buoy.gif":"launch/stocks/facility_buoy.webp","display/0.3.2/facility_rail_bogie.gif":"launch/stocks/facility_rail_bogie.webp","display/0.3.2/facility_field_trailer.gif":"launch/stocks/facility_field_trailer.webp","display/0.3.2/facility_franken_frame.gif":"launch/stocks/facility_franken_frame.webp","display/0.3.2/facility_quad_walker.gif":"launch/stocks/facility_quad_walker.webp","display/0.3.2/facility_wrench.gif":"launch/stocks/facility_wrench.webp","../assets/curseforge/i-am-giant-and-proud/0.3.2/installment_missile-FP.gif":"launch/controls/installment_missile-FP.webp","../assets/curseforge/i-am-giant-and-proud/0.3.2/installment_missile-TP.gif":"launch/controls/installment_missile-TP.webp","display/0.3.0/chicken_don.gif":"launch/units/chicken_don.webp","display/0.3.0/module_relic_chain.gif":"launch/stocks/module_relic_chain.webp","display/0.3.0/chicken_mecha_core.gif":"launch/stocks/chicken_mecha_core.webp","../assets/curseforge/i-am-giant-and-proud/0.3.0/nectar_near-FP.gif":"launch/stocks/0.3.0-nectar_near-FP.webp","../assets/curseforge/i-am-giant-and-proud/0.3.0/nectar_near-TP.gif":"launch/stocks/0.3.0-nectar_near-TP.webp","../assets/curseforge/i-am-giant-and-proud/0.3.0/nectar_wall-FP.gif":"launch/stocks/0.3.0-nectar_wall-FP.webp","../assets/curseforge/i-am-giant-and-proud/0.3.0/nectar_wall-TP.gif":"launch/stocks/0.3.0-nectar_wall-TP.webp"}
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const inView=new Set()
function animateImage(im,on){
 const key=on&&!motion.matches&&!document.hidden?im.dataset.anim:im.dataset.poster
 if(key&&im.getAttribute('src')!==key)im.src=key
}
const watch=new IntersectionObserver(entries=>{
 for(const e of entries){
  const im=e.target,on=e.isIntersecting&&im.isConnected
  if(on)inView.add(im);else inView.delete(im)
  animateImage(im,on)
 }
})
function refresh(){for(let im of inView)animateImage(im,true)}
motion.addEventListener('change',refresh);document.addEventListener('visibilitychange',refresh)
window.movieImg=(src,alt)=>{
 const name=src.split('/').pop().slice(0,-4)
 const poster=stills[src]||'launch/controls/'+name+'.webp'
 return '<img loading="lazy" src="'+poster+'" data-anim="'+src+'" alt="'+alt+'">'
}
function pictures(){
 watch.disconnect();inView.clear()
 for(const im of document.querySelectorAll('main img[data-anim],main img[src$=".gif"]')){
 const src=im.getAttribute('src')
 if(!im.dataset.anim&&stills[src]){im.dataset.anim=src;im.src=stills[src]}
 if(!im.dataset.anim)continue
 im.dataset.poster=im.dataset.poster||im.getAttribute('src')
 watch.observe(im)
 }
}
function toggle(open){nav.hidden=!open;menu.setAttribute('aria-expanded',String(open))}
menu.onclick=()=>toggle(nav.hidden)
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){toggle(false);if($('zoom').open)$('zoom').close()}
 if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)){e.preventDefault();if($('filter'))$('filter').focus();else location.href=document.querySelector('.find').href}
})
const historic=location.search.includes('v=0.2.11')||location.pathname.includes('0.2.11')
if(historic)for(const a of document.querySelectorAll('header a[href^="index.html"]'))if(!/(carrier|goals|monsters)/.test(a.hash))a.search='?v=0.2.11'
if(location.search.includes('v=0.3.0')||location.pathname.includes('archive-0.3.0'))for(const a of document.querySelectorAll('header a[href^="index.html"]'))a.search='?v=0.3.0'
for(const a of document.querySelectorAll('.jumpLinks a')){
 if(a.pathname===location.pathname)a.setAttribute('aria-current','page')
}
function active(){
 if(body.classList.contains('wiki031')||english)return
 let path=location.pathname.split('/').pop()||'index.html',type=location.hash.slice(1).split(/[/?]/)[0]||'home'
 for(let a of document.querySelectorAll('.topline nav a')){
 let current=path==='giants.html'?a.pathname.endsWith('/giants.html'):path==='index.html'?(a.hash==='#'+(type==='carrier'?'start':['skills','gear','monsters','bases','combos','goals'].includes(type)?'frames':type)):(path.includes('versions')||path.includes('changes'))&&a.pathname.endsWith('/versions.html')
 if(current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
 }
}
active();window.addEventListener('hashchange',active)
const dlg=document.createElement('dialog');dlg.id='zoom';dlg.innerHTML='<button aria-label="關閉大圖">關閉 ×</button><img alt=""><div></div>';document.body.append(dlg)
dlg.onclick=()=>dlg.close();dlg.onclose=()=>dlg.querySelector('img').removeAttribute('src')
document.addEventListener('click',e=>{
 const im=e.target.closest('figure img, .showcase img[data-zoom]')
 if(!im)return;dlg.querySelector('img').src=im.dataset.anim||im.src;dlg.querySelector('img').alt=im.alt;dlg.querySelector('div').textContent=im.alt;dlg.showModal()
})
function decorate(){
 pictures()
 for(const el of document.querySelectorAll('figure img:not([tabindex]),.showcase img[data-zoom]:not([tabindex])')){
 el.setAttribute('tabindex','0');el.setAttribute('role','button');el.setAttribute('aria-label','放大 '+el.alt);el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.click()}}
 }
 for(const block of document.querySelectorAll('.scroll')){block.tabIndex=0;block.setAttribute('role','region');block.setAttribute('aria-label','表格，可水平捲動')}
}
const skip=document.querySelector('.skip')
if(skip)skip.onclick=e=>{e.preventDefault();$('main').tabIndex=-1;$('main').focus();window.scrollTo(0,0)}
let lastMark
function chapters(){
 if(lastMark)window.removeEventListener('scroll',lastMark)
 const mount=$('chapters'),article=$('article')
 if(!mount||!article)return
 const here=$('app')?location.hash.slice(1).split('?')[0]:''
 let heads=[...article.querySelectorAll('h2')];mount.innerHTML='<div class="number">'+(english?'Contents':'章節目錄')+'</div>'+heads.map((h,i)=>{
 if(!h.id)h.id='chapter-'+i
 return '<a href="#'+(here?here+'?chapter=':'')+h.id+'"><em>'+String(i+1).padStart(2,'0')+'</em>'+h.textContent.replace(/^0\d\s*(\/\s*)?/,'').split('　').pop()+'</a>'
 }).join('')+'<a href="#'+(here||'main')+'">↑　'+(english?'Back to top':'回到頁首')+'</a>'
 const tableButton=document.createElement('button')
 tableButton.textContent=english?'Contents　＋':'章節目錄　＋'
 tableButton.setAttribute('aria-expanded','false')
 tableButton.onclick=()=>{const open=mount.classList.toggle('expanded');tableButton.setAttribute('aria-expanded',String(open));tableButton.textContent=(english?'Contents':'章節目錄')+(open?'　－':'　＋')}
 mount.prepend(tableButton)
 const items=mount.querySelectorAll('a')
 const mark=()=>{let pick=0;heads.forEach((h,i)=>{if(h.getBoundingClientRect().top<170)pick=i});items.forEach((a,i)=>a.classList.toggle('chosen',i===pick))}
 lastMark=mark;mark();window.addEventListener('scroll',mark,{passive:true})
 const target=here?new URLSearchParams(location.hash.split('?')[1]).get('chapter'):location.hash.slice(1)
 if(target && (!here||heads.some(h=>h.id===target)))requestAnimationFrame(()=>$(target)?.scrollIntoView())
}
window.finishLayout=()=>{decorate();chapters()}
window.finishLayout()
 if(english){dlg.querySelector('button').textContent='Close ×';dlg.querySelector('button').ariaLabel='Close';$('chapters').ariaLabel='Contents'}
})()

