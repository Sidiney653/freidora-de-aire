for (const panel of document.querySelectorAll('.js-carousel')) {
  const track=panel.querySelector('.carousel-track');
  const slides=[...track.children];
  const dots=panel.querySelector('.car-dots');
  let index=0,start=null;
  function show(i){
    index=(i+slides.length)%slides.length;
    track.style.transform='translateX(-'+100*index+'%)';
    slides.forEach((slide,n)=>slide.setAttribute('aria-hidden',String(n!==index)));
    [...dots.children].forEach((button,n)=>{
      button.classList.toggle('active',n===index);
      button.setAttribute('aria-pressed',String(n===index));
    });
  }
  slides.forEach((slide,i)=>{
    const b=document.createElement('button');
    b.type='button';
    b.setAttribute('aria-label','Ver imagen '+(i+1));
    b.addEventListener('click',()=>show(i));
    dots.append(b);
  });
  panel.querySelector('.prev').addEventListener('click',()=>show(index-1));
  panel.querySelector('.next').addEventListener('click',()=>show(index+1));
  panel.addEventListener('keydown',e=>{
    if (e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(index+(e.key==='ArrowLeft'?-1:1));}
  });
  track.addEventListener('touchstart',e=>{start=e.changedTouches[0].clientX;},{passive:true});
  track.addEventListener('touchend',e=>{
    const dx=e.changedTouches[0].clientX-start; start=null;
    if(Math.abs(dx)>55)show(index+(dx<0?1:-1));
  },{passive:true});
  show(0);
}
for(const [n,el] of [...document.querySelectorAll('.faq-item')].entries()){
  const b=el.querySelector('.faq-q'),a=el.querySelector('.faq-a');
  a.id='respuesta-'+(n+1);b.setAttribute('aria-controls',a.id);b.setAttribute('aria-expanded','false');a.inert=true;
  b.addEventListener('click',()=>{
    const open=el.classList.toggle('open');
    a.inert=!open;a.style.maxHeight=open?a.scrollHeight+'px':'0';
    b.setAttribute('aria-expanded',String(open));
  });
}
for(const track of document.querySelectorAll('.ad-track,.fb-marquee')){
  const items=[...track.children];
  for(const item of items){
    const clone=item.cloneNode(true);clone.setAttribute('aria-hidden','true');track.append(clone);
  }
}

{
  const timer = document.getElementById('timer');
  if (timer?.getAttribute('role') === 'timer') {
    const key = 'airfryer-recetario-timer-ends-v1';
    const now = Date.now();
    let deadline = now + 10 * 60 * 1000;
    try {
      const previous = Number(sessionStorage.getItem(key));
      if (Number.isFinite(previous) && previous > 0) {
        deadline = previous;
      } else {
        sessionStorage.setItem(key, String(deadline));
      }
    } catch (_) {
      // A browser that blocks storage can still count down on this page.
    }
    let tick;
    const update = () => {
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      const minutes = Math.floor(seconds / 60);
      timer.textContent = String(minutes).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
      if (!seconds && tick !== undefined) clearInterval(tick);
    };
    update();
    if (deadline > now) tick = setInterval(update, 250);
  }
}
