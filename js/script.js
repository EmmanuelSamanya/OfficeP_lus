document.addEventListener('DOMContentLoaded',()=>{
  // Gallery Search/Filter Interactivity
  const gallerySearchForm = document.getElementById('gallery-search-form');
  const gallerySearchInput = document.getElementById('gallery-search');
  if(gallerySearchForm && gallerySearchInput) {
    gallerySearchForm.addEventListener('submit', e => {
      e.preventDefault();
      const q = gallerySearchInput.value.toLowerCase().trim();
      document.querySelectorAll('.gallery-grid .gallery-item').forEach(card => {
        const text = card.textContent?.toLowerCase() || '';
        card.style.display = q === '' || text.includes(q) ? '' : 'none';
      });
    });
  }

  // Featured Product Slider Interactivity
  const featuredSlides = document.querySelectorAll('.featured-slide');
  const featuredPrev = document.querySelector('.featured-prev');
  const featuredNext = document.querySelector('.featured-next');
  let featuredIdx = 0;
  function showFeatured(idx) {
    featuredSlides.forEach((slide, i) => {
      slide.classList.toggle('active', i === idx);
    });
  }
  if(featuredPrev && featuredNext && featuredSlides.length) {
    featuredPrev.addEventListener('click', () => {
      featuredIdx = (featuredIdx - 1 + featuredSlides.length) % featuredSlides.length;
      showFeatured(featuredIdx);
    });
    featuredNext.addEventListener('click', () => {
      featuredIdx = (featuredIdx + 1) % featuredSlides.length;
      showFeatured(featuredIdx);
    });
    // Auto-play every 5s
    setInterval(() => {
      featuredIdx = (featuredIdx + 1) % featuredSlides.length;
      showFeatured(featuredIdx);
    }, 5000);
  }
  // FAQ Accordion Interactivity
  document.querySelectorAll('.faq-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.faq-card');
      if(card) card.classList.toggle('open');
    });
  });

  // Testimonial Slider Interactivity
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.querySelector('.testimonial-prev');
  const nextBtn = document.querySelector('.testimonial-next');
  let currentSlide = 0;
  function showSlide(idx) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === idx);
    });
  }
  if(prevBtn && nextBtn && slides.length) {
    prevBtn.addEventListener('click', () => {
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      showSlide(currentSlide);
    });
    nextBtn.addEventListener('click', () => {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    });
    // Auto-play every 6s
    setInterval(() => {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    }, 6000);
  }
  // Animated Data Count for About Page Stats Section
  function animateAboutCount(el, target, duration = 1400) {
    let start = 0;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      let value = Math.floor(progress * target);
      el.textContent = value;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    };
    requestAnimationFrame(step);
  }

  function revealAboutStatsCount() {
    document.querySelectorAll('.stats .count').forEach(el => {
      const target = parseInt(el.getAttribute('data-target'), 10);
      animateAboutCount(el, target);
    });
  }

  // Trigger count animation when About stats section is revealed
  const aboutStatsSection = document.querySelector('.stats');
  if (aboutStatsSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          revealAboutStatsCount();
          observer.disconnect();
        }
      });
    }, { threshold: 0.4 });
    observer.observe(aboutStatsSection);
  }
  // Animated Data Count for Stats Section
  function animateCount(el, target, duration = 1800, decimal = false) {
    let start = 0;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      let value = decimal
        ? (progress * target).toFixed(1)
        : Math.floor(progress * target);
      el.textContent = value;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = decimal ? target.toFixed(1) : target;
      }
    };
    requestAnimationFrame(step);
  }

  function revealStatsCount() {
    document.querySelectorAll('.count').forEach(el => {
      const target = parseFloat(el.getAttribute('data-target'));
      const decimal = el.getAttribute('data-decimal') === 'true';
      animateCount(el, target, decimal ? 1200 : 1800, decimal);
    });
  }

  // Trigger count animation when stats section is revealed
  const statsSection = document.querySelector('.stats-section');
  if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          revealStatsCount();
          observer.disconnect();
        }
      });
    }, { threshold: 0.4 });
    observer.observe(statsSection);
  }
  const year=document.getElementById('year'); if(year) year.textContent=String(new Date().getFullYear());

  // Fun Fact Rotator
  const funFacts = [
    'Office Plus Uganda was the first to introduce ergonomic chairs in Kampala!',
    'We have delivered over 1200 office setups since 2018.',
    'Our fastest installation was completed in just 2 hours!',
    'We offer free design consultations for all clients.',
    'Our team speaks 4 languages to serve you better.',
    'We recycle old furniture for a greener Uganda.',
    'Our most popular product is the Executive Desk.',
    'We have a 4.9/5 client satisfaction rating!'
  ];
  let funFactIdx = 0;
  const funFactEl = document.getElementById('funfact');
  if(funFactEl) {
    setInterval(()=>{
      funFactIdx = (funFactIdx+1)%funFacts.length;
      funFactEl.textContent = funFacts[funFactIdx];
      funFactEl.classList.remove('visible');
      setTimeout(()=>funFactEl.classList.add('visible'), 100);
    }, 4000);
  }

  // Inspirational Quote Animation
  const inspireText = document.getElementById('inspire-text');
  if(inspireText) {
    setInterval(()=>{
      inspireText.classList.toggle('highlight');
    }, 2500);
  }
  // Navbar dropdown toggles (for mobile/keyboard)
  document.querySelectorAll('.dropdown-toggle').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const expanded=btn.getAttribute('aria-expanded')==='true';
      btn.setAttribute('aria-expanded', String(!expanded));
      const menu=btn.parentElement?.querySelector('.dropdown');
      if(menu) menu.style.display=expanded?'none':'block';
    });
  });

  // Simple hero slider
  const slider=document.querySelector('[data-slider]');
  if(slider){
    const slides=slider.querySelector('.slides');
    const images=slides?slides.querySelectorAll('img'):[];
    let idx=0; const go=(i)=>{ idx=(i+images.length)%images.length; if(slides) slides.style.transform=`translateX(-${idx*100}%)`; };
    const prev=slider.querySelector('.prev'); const next=slider.querySelector('.next');
    prev?.addEventListener('click',()=>go(idx-1));
    next?.addEventListener('click',()=>go(idx+1));
    // auto-play
    setInterval(()=>go(idx+1), 5000);
    // layout slides side-by-side
    if(slides){ slides.style.width = `${images.length*100}%`; images.forEach(img=>{ img.style.width = `${100/images.length}%`; img.style.flex='0 0 auto'; }); }
  }

  // Scroll reveal for elements with .reveal
  const observer=new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){ entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    });
  },{threshold:0.12});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

  // Active link highlight based on current path
  const path=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.menu a').forEach(a=>{ if(a.getAttribute('href')===path){ a.classList.add('active'); }});
  
  // Back to top button
  const backBtn=document.createElement('button');
  backBtn.className='back-to-top';
  backBtn.innerHTML='&#8593;';
  backBtn.setAttribute('aria-label','Back to top');
  document.body.appendChild(backBtn);
  const toggleBackBtn=()=>{ if(window.scrollY>360) backBtn.classList.add('visible'); else backBtn.classList.remove('visible'); };
  window.addEventListener('scroll',toggleBackBtn,{passive:true});
  backBtn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

  // Lightbox (delegated)
  const overlay=document.createElement('div'); overlay.className='lightbox-overlay';
  overlay.innerHTML='<div class="lightbox-content"><button class="lightbox-close" aria-label="Close">&#10005;</button><img class="lightbox-img" alt=""><div class="lightbox-caption"></div><button class="lightbox-prev" aria-label="Previous">&#10094;</button><button class="lightbox-next" aria-label="Next">&#10095;</button></div>';
  document.body.appendChild(overlay);
  const imgEl=overlay.querySelector('.lightbox-img');
  const captionEl=overlay.querySelector('.lightbox-caption');
  const closeEl=overlay.querySelector('.lightbox-close');
  const prevEl=overlay.querySelector('.lightbox-prev');
  const nextEl=overlay.querySelector('.lightbox-next');
  let galleryImages=[]; let currentIndex=0;
  const openLightbox=(images,index)=>{ galleryImages=images; currentIndex=index; const {src,alt}=galleryImages[currentIndex]; imgEl.src=src; imgEl.alt=alt||''; captionEl.textContent=alt||''; overlay.classList.add('open'); };
  const navigate=(delta)=>{ if(!galleryImages.length) return; currentIndex=(currentIndex+delta+galleryImages.length)%galleryImages.length; const {src,alt}=galleryImages[currentIndex]; imgEl.src=src; imgEl.alt=alt||''; captionEl.textContent=alt||''; };
  closeEl.addEventListener('click',()=>overlay.classList.remove('open'));
  overlay.addEventListener('click',(e)=>{ if(e.target===overlay) overlay.classList.remove('open'); });
  prevEl.addEventListener('click',()=>navigate(-1));
  nextEl.addEventListener('click',()=>navigate(1));
  document.addEventListener('keydown',(e)=>{ if(!overlay.classList.contains('open')) return; if(e.key==='Escape') overlay.classList.remove('open'); if(e.key==='ArrowLeft') navigate(-1); if(e.key==='ArrowRight') navigate(1); });
  // Attach to product galleries
  document.querySelectorAll('.product-gallery').forEach(gal=>{
    const imgs=[...gal.querySelectorAll('img')];
    imgs.forEach((img,i)=>{
      img.style.cursor='zoom-in';
      img.addEventListener('click',()=>openLightbox(imgs.map(im=>({src:im.src,alt:im.alt})), i));
    });
  });

  // Search/filter across home and gallery
  const searchForm=document.getElementById('site-search');
  const applyFilter=(term)=>{
    const q=(term||'').toLowerCase().trim();
    document.querySelectorAll('#home-products .product-card, .gallery-grid .gallery-item').forEach(card=>{
      const text=card.textContent?.toLowerCase()||'';
      card.style.display = q==='' || text.includes(q) ? '' : 'none';
    });
  };
  searchForm?.addEventListener('submit',(e)=>{ e.preventDefault(); const q=document.getElementById('q'); if(q instanceof HTMLInputElement) applyFilter(q.value); });

  // Delegate clicks on .order-btn for prefill
  document.addEventListener('click',(e)=>{
    const el=e.target; if(!(el instanceof Element)) return;
    if(el.matches('[data-order]')){ e.preventDefault(); const p=encodeURIComponent(el.getAttribute('data-order')||''); window.location.href=`contact.html?product=${p}`; }
  });

    // Animated background transition on scroll
    let lastScrollY = window.scrollY;
    window.addEventListener('scroll', () => {
      const body = document.body;
      if(window.scrollY > lastScrollY) {
        body.style.background = 'linear-gradient(120deg,#f7b32b 0%,#e0f7fa 100%)';
      } else {
        body.style.background = 'linear-gradient(120deg,#e0f7fa 0%,#f7b32b 100%)';
      }
      lastScrollY = window.scrollY;
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
          e.preventDefault();
          target.scrollIntoView({behavior: 'smooth'});
        }
      });
    });

    // Confetti effect on button click
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('click', function(e) {
        // Simple confetti burst
        for(let i=0; i<18; i++) {
          const conf = document.createElement('div');
          conf.style.position = 'fixed';
          conf.style.left = (e.clientX + (Math.random()-0.5)*80) + 'px';
          conf.style.top = (e.clientY + (Math.random()-0.5)*40) + 'px';
          conf.style.width = conf.style.height = (8+Math.random()*8)+'px';
          conf.style.background = `hsl(${Math.random()*360},80%,60%)`;
          conf.style.borderRadius = '50%';
          conf.style.zIndex = 9999;
          conf.style.opacity = '0.8';
          conf.style.pointerEvents = 'none';
          document.body.appendChild(conf);
          setTimeout(()=>{
            conf.style.transform = `translateY(${80+Math.random()*60}px) scale(0.7)`;
            conf.style.opacity = '0';
          }, 10);
          setTimeout(()=>conf.remove(), 900+Math.random()*400);
        }
      });
    });
});

