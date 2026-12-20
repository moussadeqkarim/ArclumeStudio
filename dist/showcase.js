(() => {
  const header = document.querySelector('header');
  const studio = !!header.querySelector('#menu');
  header.classList.add('dock');
  const links = [['Web','websites'],['Shopify','shopify'],['Motion','motion'],['Ads','ads'],['Branding','branding']];
  const nav = header.querySelector('nav');
  const categories = links.map(([label, key]) =>
    '<a href="/studio/?category='+key+'#gallery">'+label+'</a>').join('');
  nav.insertAdjacentHTML('afterbegin', categories);
  const desktop = matchMedia('(min-width:1101px)');
  const menuMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let menuFrame = 0;
  let hideTimer = 0;
  let previousTime = 0;
  let left = 0, right = 0, targetLeft = 0, targetRight = 0;
  let direction = 1;

  function drawHighlight() {
    nav.style.setProperty('--pill-left', left + 'px');
    nav.style.setProperty('--pill-width', Math.max(0, right - left) + 'px');
  }

  function animateHighlight(now) {
    const elapsed = Math.min(32, now - previousTime);
    previousTime = now;
    // The leading edge responds immediately. The trailing edge catches up.
    const fast = 1 - Math.exp(-elapsed / 20);
    const slow = 1 - Math.exp(-elapsed / 170);
    left += (targetLeft - left) * (direction < 0 ? fast : slow);
    right += (targetRight - right) * (direction > 0 ? fast : slow);
    const settled = Math.abs(left - targetLeft) < .15 && Math.abs(right - targetRight) < .15;
    if (settled) {
      left = targetLeft;
      right = targetRight;
    }
    drawHighlight();
    menuFrame = settled ? 0 : requestAnimationFrame(animateHighlight);
  }

  function highlight(link) {
    clearTimeout(hideTimer);
    if (!desktop.matches) {
      cancelAnimationFrame(menuFrame);
      menuFrame = 0;
      nav.classList.remove('tracking');
      return;
    }
    if (!link) {
      // Keep the current position through brief pointer gaps and rapid re-entry.
      hideTimer = setTimeout(() => {
        nav.classList.remove('tracking');
      }, 180);
      return;
    }
    const nextLeft = link.offsetLeft;
    const nextRight = nextLeft + link.offsetWidth;
    if (nextLeft !== targetLeft || nextRight !== targetRight) {
      direction = nextLeft + nextRight >= left + right ? 1 : -1;
    }
    targetLeft = nextLeft;
    targetRight = nextRight;
    if (!nav.classList.contains('tracking') || menuMotion.matches) {
      cancelAnimationFrame(menuFrame);
      menuFrame = 0;
      left = targetLeft;
      right = targetRight;
      drawHighlight();
    } else if (!menuFrame) {
      previousTime = performance.now();
      menuFrame = requestAnimationFrame(animateHighlight);
    }
    nav.classList.add('tracking');
  }
  function followMenu() {
    const item = 'a:not(.nav-contact)';
    highlight(nav.querySelector(item + ':hover') || nav.querySelector(item + ':focus-visible'));
  }
  nav.addEventListener('pointermove', event => {
    const link = event.target.closest('a:not(.nav-contact)');
    if (link && nav.contains(link)) highlight(link);
    else highlight(null);
  });
  nav.addEventListener('pointerleave', () => highlight(nav.querySelector('a:not(.nav-contact):focus-visible')));
  nav.addEventListener('focusin', followMenu);
  nav.addEventListener('focusout', () => requestAnimationFrame(followMenu));
  window.addEventListener('resize', followMenu);
  menuMotion.addEventListener('change', followMenu);
  document.fonts.ready.then(followMenu);
  if (studio) {
    document.querySelector('#mobile nav').insertAdjacentHTML('afterbegin', categories);
  } else {
    nav.addEventListener('click', () => {
      nav.classList.remove('is-open');
      header.querySelector('.menu-toggle').setAttribute('aria-expanded','false');
    });
  }

  const stage = document.querySelector('.showcase');
  if (!stage) return;
  const stack = stage.querySelector('.fan');
  const orbit = document.querySelector('.orbit');
  const artworks = ['flower','auto','fashion','audio','pace','shop-pomme','ad-leica','ad-matcha','shop-orbe','soap','shoe','ad-instax'];
  const cards = artworks.map((id,index) => {
    const img = new Image();
    img.alt = '';
    img.src = 'studio/media/'+id+'-480.webp';
    img.loading = 'lazy';
    orbit.append(img);
    return img;
  });
  const slides = [
    ['flower','auto','fashion','audio','pace'],
    ['shop-pomme','shop-orbe','shop-nival','shop-sugo','shop-verdure'],
    ['ad-matcha','ad-leica','ad-instax','ad-oatly','ad-sony'],
    ['citrus','soap','pace','flower','fashion']
  ];
  const controls = [...stage.querySelectorAll('.choices button')];
  controls.forEach((button,index) => button.onclick = () => {
    controls.forEach(item => item.setAttribute('aria-pressed',String(item===button)));
    stack.querySelectorAll('img').forEach((img,i) => {
      img.src = 'studio/media/'+slides[index][i]+(i===2?'.webp':'-480.webp');
    });
    stack.href = '/studio/?category='+button.dataset.category+'#gallery';
    stack.setAttribute('aria-label','Explore '+button.textContent);
    if (!motion.matches && !paused) stack.animate([{opacity:.5,transform:'scale(.94)'},{opacity:1,transform:'scale(1)'}],{duration:420,easing:'ease-out'});
  });
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = document.querySelector('.orbit-toggle');
  let paused = motion.matches;
  let angle = 0, speed = 0, last = 0, previousY = scrollY, frame;
  const visible = new Set();
  const narrow = matchMedia('(max-width:700px)');
  function draw(now) {
    frame = 0;
    const dt = Math.min(.05,(now-last)/1000);
    last = now;
    const delta = Math.abs(scrollY-previousY);
    previousY = scrollY;
    speed = Math.min(1.6,speed*Math.exp(-dt*4)+delta*.002);
    if (!paused) angle += dt*(.095+speed);
    if (visible.has(orbit) || paused) cards.forEach((card,i) => {
      const t = angle + i*Math.PI*2/cards.length;
      const radius = narrow.matches ? .51 : (i%2 ? .446 : .416);
      card.style.transform = 'translate(-50%,-50%) translate('+Math.cos(t)*radius*100+'cqw,'+Math.sin(t)*Math.min(radius,.44)*100+'cqh) rotate('+Math.sin(t*3)*8+'deg) scale('+(i%3===0?1.1:.92)+')';
    });
    if (visible.has(stack) || paused) stack.querySelectorAll('img').forEach((img,i) => {
      img.style.translate = '0 '+(paused?0:Math.sin(angle*8+i)*3)+'%';
    });
    if (!paused && visible.size) frame = requestAnimationFrame(draw);
  }
  function update() {
    cancelAnimationFrame(frame);
    previousY = scrollY;
    toggle.textContent = paused?'Play motion':'Pause motion';
    draw(performance.now());
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    toggle.hidden = !visible.size;
    update();
  });
  observer.observe(stage);
  observer.observe(stack);
  observer.observe(orbit);
  toggle.onclick = () => {paused = !paused; update()};
  motion.addEventListener('change',()=>{paused=motion.matches;update()});
  update();
})();
