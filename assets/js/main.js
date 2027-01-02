
const observer = new IntersectionObserver((entries)=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Home hero is data-driven: swap image/logo paths in portfolio-config.js only.
const heroHost = document.querySelector('[data-hero-gallery]');
if(heroHost && window.PORTFOLIO_CONFIG){
  const projects = window.PORTFOLIO_CONFIG.projects;
  const slidesHost = heroHost.querySelector('[data-hero-slides]');
  slidesHost.innerHTML = projects.map((p,i)=>`<article class="hero-slide ${i===0?'active':''}" data-hero-slide data-project="${p.slug}">
    <img class="hero-image" src="assets/images/heroes/${p.hero}" alt="${p.company} — ${p.title}" style="object-position:${p.position||'center'}">
    <div class="hero-shade"></div>
    <div class="hero-copy">
      <div class="hero-company-lockup"><div class="hero-company">${p.company}</div></div>
      <div class="hero-kicker">${p.sector}</div>
      <h1 class="hero-title">${p.title}</h1>
      <p class="hero-subtitle">${p.subtitle}</p>
      <a class="hero-link pulse-link" href="project-${p.slug}.html#case">Explore case <span>↗</span></a>
    </div>
  </article>`).join('');
  const slides=[...heroHost.querySelectorAll('[data-hero-slide]')];
  const counter=heroHost.querySelector('[data-hero-count]');
  const bar=heroHost.querySelector('[data-hero-progress] span');
  const requestedHero=new URLSearchParams(window.location.search).get('hero');
  const requestedIndex=requestedHero?projects.findIndex(p=>p.slug===requestedHero):-1;
  let current=requestedIndex>=0?requestedIndex:0,timer=null;
  const duration=7000;
  const show=(n)=>{current=(n+slides.length)%slides.length;slides.forEach((s,i)=>s.classList.toggle('active',i===current));if(counter)counter.textContent=`${String(current+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;if(bar){bar.style.animation='none';void bar.offsetWidth;bar.style.animation=`heroProgress ${duration}ms linear`}};
  const start=()=>{clearInterval(timer);timer=setInterval(()=>show(current+1),duration)};
  heroHost.querySelector('[data-hero-prev]')?.addEventListener('click',()=>{show(current-1);start()});
  heroHost.querySelector('[data-hero-next]')?.addEventListener('click',()=>{show(current+1);start()});
  let sx=0;heroHost.addEventListener('touchstart',e=>sx=e.changedTouches[0].screenX,{passive:true});heroHost.addEventListener('touchend',e=>{const dx=e.changedTouches[0].screenX-sx;if(Math.abs(dx)>50){show(current+(dx<0?1:-1));start()}},{passive:true});
  show(current);start();
}

// Technical project slideshow
for(const deck of document.querySelectorAll('[data-presentation]')){
  const slides=[...deck.querySelectorAll('.presentation-slide')],dotsWrap=deck.querySelector('.presentation-dots'),counter=deck.querySelector('.slide-counter'),prev=deck.querySelector('[data-prev]'),next=deck.querySelector('[data-next]'),auto=deck.querySelector('[data-autoplay]'),full=deck.querySelector('[data-fullscreen]');let current=0,playing=true,timer=null,sx=0;
  slides.forEach((_,i)=>{const d=document.createElement('button');d.className='presentation-dot';d.setAttribute('aria-label',`Ir para slide ${i+1}`);d.onclick=()=>{show(i);restart()};dotsWrap.appendChild(d)});const dots=[...dotsWrap.children];
  function show(i){current=(i+slides.length)%slides.length;slides.forEach((s,j)=>s.classList.toggle('active',j===current));dots.forEach((d,j)=>d.classList.toggle('active',j===current));if(counter)counter.textContent=`${current+1} / ${slides.length}`}
  function stop(){if(timer)clearInterval(timer);timer=null}function start(){stop();if(playing&&slides.length>1)timer=setInterval(()=>show(current+1),8000)}function restart(){start()}
  prev?.addEventListener('click',()=>{show(current-1);restart()});next?.addEventListener('click',()=>{show(current+1);restart()});auto?.addEventListener('click',()=>{playing=!playing;auto.textContent=playing?'Pausar':'Reproduzir';start()});full?.addEventListener('click',async()=>{try{if(!document.fullscreenElement)await deck.requestFullscreen();else await document.exitFullscreen()}catch(e){}});
  deck.addEventListener('mouseenter',stop);deck.addEventListener('mouseleave',start);deck.addEventListener('touchstart',e=>sx=e.changedTouches[0].screenX,{passive:true});deck.addEventListener('touchend',e=>{const dx=e.changedTouches[0].screenX-sx;if(Math.abs(dx)>45){show(current+(dx<0?1:-1));restart()}},{passive:true});
  document.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){show(current+1);restart()}if(e.key==='ArrowLeft'){show(current-1);restart()}});document.addEventListener('fullscreenchange',()=>{if(full)full.textContent=document.fullscreenElement?'Sair da tela cheia':'Tela cheia'});show(0);start();
}

const style=document.createElement('style');style.textContent='@keyframes heroProgress{from{width:0}to{width:100%}}';document.head.appendChild(style);

/* v8: adapt fixed navigation contrast to the content underneath it. */
(() => {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;

  const isDarkSurface = (el) => {
    if (!el) return false;
    return Boolean(
      el.closest('.hero-gallery, .project-hero, .section-hero, .presentation-section, .architecture-section, .about-dark')
    );
  };

  const updateNavContrast = () => {
    const x = Math.min(window.innerWidth - 8, Math.max(8, window.innerWidth * 0.5));
    const y = Math.min(window.innerHeight - 8, 96);
    const beneath = document.elementFromPoint(x, y);
    nav.classList.toggle('on-light', !isDarkSurface(beneath));
  };

  updateNavContrast();
  window.addEventListener('scroll', updateNavContrast, {passive:true});
  window.addEventListener('resize', updateNavContrast);
})();
