const links=[...document.querySelectorAll('.rail a')], sections=links.map(a=>document.querySelector(a.hash)), meter=document.querySelector('.meter')
let active=-1
function track(){
 const max=document.documentElement.scrollHeight-innerHeight
 meter.style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/Math.max(1,max)))+')'
 document.body.classList.toggle('scrolled',scrollY>430)
 let i=scrollY>=max-2?sections.length-1:sections.reduce((n,s,j)=>s.getBoundingClientRect().top<=Math.max(155,innerHeight*.32)?j:n,0)
 if(i===active)return
 active=i
 document.querySelectorAll('.rail a, header nav a').forEach(a=>{if(a.hash===links[i].hash)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
}
addEventListener('scroll',track,{passive:true});addEventListener('resize',track);track()
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('arrived');io.unobserve(e.target)}}))
 document.querySelectorAll('.story article,.frame,#uslugi .grid,#kontakt form,#pytania>div').forEach(el=>io.observe(el))
}