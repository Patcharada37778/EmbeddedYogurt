// Mark active nav
(function(){
  const current = document.body.getAttribute('data-current')
  const items = document.querySelectorAll('.nav-item')
  items.forEach(a => a.classList.toggle('is-active', a.dataset.page === current))
})();

// Simple reveal-on-scroll
(function(){
  const els = document.querySelectorAll('.reveal')
  if(!('IntersectionObserver' in window)){ els.forEach(e=>e.classList.add('in-view')); return }
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in-view')
        io.unobserve(entry.target)
      }
    })
  }, {threshold: 0.2})
  els.forEach(el => io.observe(el))
})();

// Tiny mock updates for Home stats
const tempEl = document.querySelector('[data-temp]')
const humEl = document.querySelector('[data-hum]')
function wobble(v, d){ const delta=(Math.random()*2-1)*d; return Math.round((v+delta)*10)/10 }
let temp=25, hum=33
if(tempEl && humEl){
  setInterval(()=>{
    temp=wobble(temp,0.25); hum=wobble(hum,0.6);
    tempEl.textContent = temp.toFixed(1).replace(/\.0$/, '');
    humEl.textContent = hum.toFixed(0);
  }, 3000)
}
