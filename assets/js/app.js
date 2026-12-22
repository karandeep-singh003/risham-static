/* ------------------------------------------------------------------
   RISHAM.IN — shared code for every page
   Header, footer, bag, wishlist, search and the WhatsApp order message.
------------------------------------------------------------------- */
(function () {
  'use strict';

  const CFG = window.RISHAM || {};
  const DATA = window.CATALOG || { categories: [], products: [], focus: {} };
  const IMG = 'assets/images/';
  const reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ---------- small helpers ---------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (n) => '₹' + Number(n || 0).toLocaleString('en-IN');

  const catById = (id) => DATA.categories.find((c) => c.id === id);
  const productById = (id) => DATA.products.find((p) => p.id === id);
  const productsIn = (catId) => DATA.products.filter((p) => p.cat === catId);
  const focusOf = (file) => (DATA.focus && DATA.focus[file]) || '50% 10%';
  const sizesOf = (p) => (p.sizes && p.sizes.length ? p.sizes : (CFG.sizes && CFG.sizes.length ? CFG.sizes : ['Free size']));
  const offPct = (p) => (p.mrp && p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0);
  const productUrl = (p) => 'product.html?id=' + encodeURIComponent(p.id);
  const catUrl = (id) => 'collection.html' + (id ? '?c=' + encodeURIComponent(id) : '');
  const altFor = (p) => {
    const c = catById(p.cat);
    return p.name + ' — ' + (p.colour ? p.colour.toLowerCase() + ' ' : '') + (c ? c.short + ' ' : '') + 'suit worn by a model';
  };

  /* Photos: catalog names end in .jpg; the site shows light WebP copies instead.
     assets/images/<cat>/<name>.webp    = large (1000px) for big frames
     assets/images/sm/<cat>/<name>.webp = small (520px) for cards, tiles, thumbs
     The browser picks the size it needs from srcset + sizes. */
  const webp = (file) => String(file).replace(/\.jpe?g$/i, '.webp');
  const bigSrc = (file) => IMG + esc(webp(file));
  const smallSrc = (file) => IMG + 'sm/' + esc(webp(file));
  function img(file, alt, o) {
    o = o || {};
    return '<img src="' + bigSrc(file) + '" srcset="' + smallSrc(file) + ' 520w, ' + bigSrc(file) + ' 1000w"' +
      ' sizes="' + (o.sizes || '(max-width: 560px) 50vw, 360px') + '"' +
      ' alt="' + esc(alt || '') + '" style="object-position:' + focusOf(file) + '"' +
      (o.cls ? ' class="' + o.cls + '"' : '') +
      (o.eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
  }

  /* ---------- icons ---------- */
  const line = (d) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  const I = {
    bag: line('<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>'),
    heart: line('<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.500 15.4 12 20 12 20z"/>'),
    search: line('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>'),
    menu: line('<path d="M4 7h16M4 12h16M4 17h10"/>'),
    close: line('<path d="M6 6l12 12M18 6 6 18"/>'),
    arrow: line('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    check: line('<path d="m5 12.500 4.500 4.500L19 7"/>'),
    ig: line('<rect x="4" y="4" width="16" height="16" rx="4.500"/><circle cx="12" cy="12" r="3.600"/><circle cx="16.800" cy="7.200" r=".600" fill="currentColor"/>'),
    fb: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.600 21v-7.400h2.500l.400-3h-2.900V8.700c0-.900.300-1.500 1.600-1.500h1.500V4.500c-.300 0-1.200-.100-2.200-.100-2.300 0-3.800 1.400-3.800 3.900v2.300H8.200v3h2.500V21h2.900z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.030-.967-.273-.099-.471-.148-.670.150-.197.297-.767.966-.940 1.164-.173.199-.347.223-.644.075-.297-.150-1.255-.463-2.390-1.475-.883-.788-1.480-1.761-1.653-2.059-.173-.297-.018-.458.130-.606.134-.133.298-.347.446-.520.149-.174.198-.298.298-.497.099-.198.050-.371-.025-.520-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.500-.669-.510-.173-.008-.371-.010-.570-.010-.198 0-.520.074-.792.372-.272.297-1.040 1.016-1.040 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.200 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.360.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.570-.347m-5.421 7.403h-.004a9.870 9.870 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.860 9.860 0 0 1-1.510-5.260c.001-5.450 4.436-9.884 9.888-9.884 2.640 0 5.122 1.030 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.450-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.050 0C5.495 0 .160 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 0 0-3.480-8.413z"/></svg>'
  };

  /* ---------- storage (works even if the browser blocks localStorage) ---------- */
  const mem = {};
  const store = {
    get(key, fallback) {
      if (key in mem) return mem[key];
      try {
        const v = JSON.parse(localStorage.getItem(key));
        return v == null ? fallback : v;
      } catch (e) { return fallback; }
    },
    set(key, v) {
      mem[key] = v;
      try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* private mode */ }
    }
  };
  const BAG_KEY = 'risham_bag_v1';
  const WISH_KEY = 'risham_wish_v1';

  /* ---------- bag ---------- */
  const Bag = {
    items() {
      const raw = store.get(BAG_KEY, []);
      return (Array.isArray(raw) ? raw : []).filter((it) => it && productById(it.id) && it.qty > 0);
    },
    save(items) { store.set(BAG_KEY, items); renderBag(); },
    add(id, size, qty) {
      const items = Bag.items();
      const hit = items.find((it) => it.id === id && it.size === size);
      if (hit) hit.qty = Math.min(20, hit.qty + (qty || 1));
      else items.push({ id: id, size: size, qty: Math.min(20, qty || 1) });
      Bag.save(items);
    },
    change(index, delta) {
      const items = Bag.items();
      if (!items[index]) return;
      items[index].qty = Math.min(20, items[index].qty + delta);
      if (items[index].qty < 1) items.splice(index, 1);
      Bag.save(items);
    },
    remove(index) {
      const items = Bag.items();
      items.splice(index, 1);
      Bag.save(items);
    },
    total(items) { return (items || Bag.items()).reduce((s, it) => s + productById(it.id).price * it.qty, 0); }
  };

  /* ---------- wishlist ---------- */
  const Wish = {
    ids() {
      const raw = store.get(WISH_KEY, []);
      return (Array.isArray(raw) ? raw : []).filter((id) => productById(id));
    },
    has(id) { return Wish.ids().indexOf(id) > -1; },
    toggle(id) {
      const ids = Wish.ids();
      const at = ids.indexOf(id);
      if (at > -1) ids.splice(at, 1); else ids.push(id);
      store.set(WISH_KEY, ids);
      syncWish();
      document.dispatchEvent(new CustomEvent('risham:wish'));
      return at === -1;
    }
  };
  function syncWish() {
    const ids = Wish.ids();
    $$('[data-wish]').forEach((b) => b.setAttribute('aria-pressed', ids.indexOf(b.getAttribute('data-wish')) > -1 ? 'true' : 'false'));
    $$('[data-wish-count]').forEach((el) => { el.textContent = ids.length; el.hidden = !ids.length; });
  }
  const wishBtn = (p) => '<button class="wish" type="button" data-wish="' + esc(p.id) + '" aria-pressed="' + (Wish.has(p.id) ? 'true' : 'false') +
    '" aria-label="Save ' + esc(p.name) + ' to wishlist">' + I.heart + '</button>';

  /* ---------- WhatsApp ---------- */
  function waLink(text) {
    const num = String(CFG.whatsapp || '').replace(/\D/g, '');
    return 'https://wa.me/' + (num.length >= 10 ? num : '') + '?text=' + encodeURIComponent(text);
  }
  const helloMessage = () => 'Hello ' + (CFG.domain || 'Risham.in') + '! I would like to know more about your suits.';
  function orderMessage(items) {
    const online = /^https?:$/.test(location.protocol);
    const lines = ['Hello ' + (CFG.domain || 'Risham.in') + '! I would like to order:', ''];
    items.forEach((it, i) => {
      const p = productById(it.id);
      if (!p) return;
      const c = catById(p.cat);
      lines.push((i + 1) + '. ' + p.name + (c ? ' (' + c.short + ')' : ''));
      lines.push('   Code: ' + (p.code || p.id) + ' | Size: ' + it.size + ' | Qty: ' + it.qty + ' | ' + money(p.price * it.qty));
      if (online) lines.push('   ' + new URL(productUrl(p), location.href).href);
    });
    lines.push('', 'Total: ' + money(Bag.total(items)), '', 'Name:', 'Delivery address with PIN code:');
    return lines.join('\n');
  }

  /* ---------- product card ---------- */
  function priceHTML(p) {
    const off = offPct(p);
    return '<p class="price"><b>' + money(p.price) + '</b>' + (off ? '<s>' + money(p.mrp) + '</s><em>' + off + '% off</em>' : '') + '</p>';
  }
  function cardHTML(p, i) {
    const c = catById(p.cat) || {};
    const delay = typeof i === 'number' ? ' style="transition-delay:' + (i % 4) * 80 + 'ms"' : '';
    return '<article class="card" data-reveal' + delay + '>' +
      '<a class="card__media" href="' + productUrl(p) + '">' +
        img(p.images[0], altFor(p), { cls: 'card__img' }) +
        (p.images[1] ? '<img class="card__img card__img--alt" alt="" data-src="' + smallSrc(p.images[1]) + '" style="object-position:' + focusOf(p.images[1]) + '">' : '') +
        (p.badge ? '<span class="badge">' + esc(p.badge) + '</span>' : '') +
      '</a>' + wishBtn(p) +
      '<div class="card__info">' +
        '<span class="card__cat">' + esc(c.short || '') + '</span>' +
        '<h3 class="card__name"><a href="' + productUrl(p) + '">' + esc(p.name) + '</a></h3>' +
        priceHTML(p) +
      '</div></article>';
  }

  /* ---------- scroll reveal ---------- */
  let io = null;
  function reveal(root) {
    const els = $$('[data-reveal]:not(.is-in)', root);
    if (reduceMotion || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    if (!io) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });
    }
    els.forEach((el) => io.observe(el));
  }

  /* ---------- header + footer + drawers ---------- */
  function currentCat() {
    const q = new URLSearchParams(location.search);
    if (/collection\.html$/.test(location.pathname)) return q.get('c') || (q.get('q') ? '' : 'all');
    if (/product\.html$/.test(location.pathname)) { const p = productById(q.get('id')); return p ? p.cat : ''; }
    return '';
  }

  function renderChrome() {
    const top = $('#site-top');
    const bottom = $('#site-bottom');
    const here = currentCat();
    const cur = (id) => (here === id ? ' aria-current="page"' : '');
    const msgs = (CFG.announcements || []).filter(Boolean);
    const brand = esc(CFG.brand || 'Risham');

    if (top) {
      top.innerHTML =
        (msgs.length ? '<div class="topbar" role="region" aria-label="Announcements">' +
          msgs.map((m, i) => '<span class="topbar__msg' + (i === 0 ? ' is-on' : '') + '">' + esc(m) + '</span>').join('') + '</div>' : '') +
        '<header class="header"><div class="wrap header__in">' +
          '<button class="icon-btn burger" type="button" data-open="menu" aria-label="Open menu">' + I.menu + '</button>' +
          '<a class="logo" href="index.html" aria-label="' + brand + ' — home">' + brand + '<span>.in</span></a>' +
          '<nav class="nav" aria-label="Shop by tradition">' +
            DATA.categories.map((c) => '<a href="' + catUrl(c.id) + '"' + cur(c.id) + '>' + esc(c.short) + '</a>').join('') +
            '<a href="' + catUrl() + '"' + cur('all') + '>All Suits</a>' +
          '</nav>' +
          '<div class="header__tools">' +
            '<button class="icon-btn" type="button" data-open="search" aria-label="Search suits">' + I.search + '</button>' +
            '<a class="icon-btn" href="' + catUrl('wishlist') + '" aria-label="Wishlist">' + I.heart + '<span class="count" data-wish-count hidden>0</span></a>' +
            '<button class="icon-btn" type="button" data-open="bag" aria-label="Open bag">' + I.bag + '<span class="count" data-bag-count hidden>0</span></button>' +
          '</div>' +
        '</div></header>';
    }

    if (bottom) {
      const contact = [];
      contact.push('<li><a href="' + waLink(helloMessage()) + '" target="_blank" rel="noopener">Chat on WhatsApp</a></li>');
      if (CFG.phoneDisplay) contact.push('<li><a href="tel:' + esc(String(CFG.phoneDisplay).replace(/[^\d+]/g, '')) + '">' + esc(CFG.phoneDisplay) + '</a></li>');
      if (CFG.email) contact.push('<li><a href="mailto:' + esc(CFG.email) + '">' + esc(CFG.email) + '</a></li>');
      if (CFG.address) contact.push('<li>' + esc(CFG.address) + '</li>');
      const social =
        (CFG.facebook ? '<a href="' + esc(CFG.facebook) + '" target="_blank" rel="noopener" aria-label="Facebook">' + I.fb + '</a>' : '') +
        (CFG.instagram ? '<a href="' + esc(CFG.instagram) + '" target="_blank" rel="noopener" aria-label="Instagram">' + I.ig + '</a>' : '') +
        '<a href="' + waLink(helloMessage()) + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + I.wa + '</a>';

      bottom.innerHTML =
        '<footer class="footer"><div class="wrap">' +
          '<div class="footer__grid">' +
            '<div class="footer__brand">' +
              '<a class="logo" href="index.html">' + brand + '<span>.in</span></a>' +
              '<p class="footer__about">' + esc(CFG.tagline || '') + '. Handpicked Punjabi, Pakistani, Lucknowi, Sharara, Anarkali and Jaipuri suits — ordered in one tap on WhatsApp.</p>' +
              '<div class="footer__social">' + social + '</div>' +
            '</div>' +
            '<div><h4>Shop by tradition</h4><ul>' +
              DATA.categories.map((c) => '<li><a href="' + catUrl(c.id) + '">' + esc(c.name) + '</a></li>').join('') +
            '</ul></div>' +
            '<div><h4>Explore</h4><ul>' +
              '<li><a href="' + catUrl() + '">All suits</a></li>' +
              '<li><a href="' + catUrl('wishlist') + '">Your wishlist</a></li>' +
              '<li><a href="index.html#how-to-order">How to order</a></li>' +
              '<li><a href="index.html#promise">The ' + brand + ' promise</a></li>' +
            '</ul></div>' +
            '<div><h4>Talk to us</h4><ul>' + contact.join('') + '</ul></div>' +
          '</div>' +
          '<div class="footer__bottom"><span>© ' + new Date().getFullYear() + ' ' + esc(CFG.domain || 'Risham.in') + ' · All rights reserved.</span><span>Made with love for every tradition.</span></div>' +
        '</div></footer>' +

        '<a class="wa-float" href="' + waLink(helloMessage()) + '" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">' + I.wa + '</a>' +
        '<div class="overlay" data-close></div>' +

        '<aside class="drawer" id="panel-bag" role="dialog" aria-modal="true" aria-label="Your bag">' +
          '<div class="drawer__head"><h2>Your Bag</h2><button class="icon-btn" type="button" data-close aria-label="Close bag">' + I.close + '</button></div>' +
          '<div class="drawer__body" id="bag-body"></div>' +
          '<div class="drawer__foot" id="bag-foot"></div>' +
        '</aside>' +

        '<aside class="drawer drawer--left mnav" id="panel-menu" role="dialog" aria-modal="true" aria-label="Menu">' +
          '<div class="drawer__head"><h2>Shop by tradition</h2><button class="icon-btn" type="button" data-close aria-label="Close menu">' + I.close + '</button></div>' +
          '<div class="drawer__body">' +
            DATA.categories.map((c) => '<a class="mnav__link" href="' + catUrl(c.id) + '">' + img(c.tile || c.cover, '') +
              '<span><strong>' + esc(c.name) + '</strong><small>' + esc(c.origin) + ' · ' + productsIn(c.id).length + ' styles</small></span></a>').join('') +
            '<div class="mnav__extra">' +
              '<a class="btn btn--wine btn--block" href="' + catUrl() + '">View all suits</a>' +
              '<a class="btn btn--ghost btn--block" href="' + waLink(helloMessage()) + '" target="_blank" rel="noopener">' + I.wa + ' Chat on WhatsApp</a>' +
            '</div>' +
          '</div>' +
        '</aside>' +

        '<div class="search" id="panel-search" role="dialog" aria-modal="true" aria-label="Search">' +
          '<div class="wrap">' +
            '<form class="search__bar" action="collection.html" role="search">' + I.search +
              '<input type="search" name="q" id="search-input" placeholder="Search suits, colours, fabrics…" autocomplete="off" aria-label="Search suits">' +
              '<button class="icon-btn" type="button" data-close aria-label="Close search">' + I.close + '</button>' +
            '</form>' +
            '<div class="search__results" id="search-results"></div>' +
          '</div>' +
        '</div>' +

        '<div class="toast" id="toast" role="status" aria-live="polite"></div>';
    }

    /* rotate the announcements */
    const bar = $$('.topbar__msg');
    if (bar.length > 1 && !reduceMotion) {
      let at = 0;
      setInterval(() => {
        bar[at].classList.remove('is-on');
        at = (at + 1) % bar.length;
        bar[at].classList.add('is-on');
      }, 4200);
    }
  }

  /* ---------- bag drawer ---------- */
  function renderBag() {
    const items = Bag.items();
    const n = items.reduce((s, it) => s + it.qty, 0);
    $$('[data-bag-count]').forEach((el) => { el.textContent = n; el.hidden = !n; });
    const body = $('#bag-body');
    const foot = $('#bag-foot');
    if (!body || !foot) return;

    if (!items.length) {
      body.innerHTML = '<div class="empty"><h3>Your bag is empty</h3><p>Pick a suit you love — your order goes straight to us on WhatsApp.</p>' +
        '<a class="btn btn--wine" href="' + catUrl() + '">Browse all suits</a></div>';
      foot.hidden = true;
      return;
    }
    foot.hidden = false;
    body.innerHTML = items.map((it, i) => {
      const p = productById(it.id);
      return '<div class="bag-item">' +
        '<a class="bag-item__img" href="' + productUrl(p) + '">' + img(p.images[0], altFor(p)) + '</a>' +
        '<div>' +
          '<a class="bag-item__name" href="' + productUrl(p) + '">' + esc(p.name) + '</a>' +
          '<p class="bag-item__meta">Size: ' + esc(it.size) + ' · ' + money(p.price) + '</p>' +
          '<div class="bag-item__row">' +
            '<div class="qty"><button type="button" data-bag-step="-1" data-i="' + i + '" aria-label="Decrease quantity">−</button>' +
            '<output aria-label="Quantity">' + it.qty + '</output>' +
            '<button type="button" data-bag-step="1" data-i="' + i + '" aria-label="Increase quantity">+</button></div>' +
            '<strong>' + money(p.price * it.qty) + '</strong>' +
          '</div>' +
          '<button class="bag-item__remove" type="button" data-bag-remove="' + i + '">Remove</button>' +
        '</div></div>';
    }).join('');
    foot.innerHTML = '<div class="bag-total"><span>Total</span><span>' + money(Bag.total(items)) + '</span></div>' +
      '<p class="bag-note">No payment here. We confirm availability, delivery and payment with you on WhatsApp.</p>' +
      '<a class="btn btn--wa btn--block" href="' + waLink(orderMessage(items)) + '" target="_blank" rel="noopener">' + I.wa + ' Send order on WhatsApp</a>';
  }

  /* ---------- panels ---------- */
  let lastFocus = null;
  function openPanel(name) {
    const panel = $('#panel-' + name);
    if (!panel) return;
    closePanels(true);
    lastFocus = document.activeElement;
    panel.classList.add('is-open');
    $('.overlay').classList.add('is-open');
    document.documentElement.classList.add('is-locked');
    if (name === 'search') { renderSearch(''); setTimeout(() => $('#search-input').focus(), 60); }
    else { const c = $('[data-close]', panel); if (c) setTimeout(() => c.focus(), 60); }
  }
  function closePanels(silent) {
    $$('.drawer.is-open, .search.is-open').forEach((el) => el.classList.remove('is-open'));
    const ov = $('.overlay');
    if (ov) ov.classList.remove('is-open');
    document.documentElement.classList.remove('is-locked');
    if (!silent && lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- search ---------- */
  function searchProducts(q) {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return DATA.products.filter((p) => {
      const c = catById(p.cat) || {};
      const hay = [p.name, p.colour, p.fabric, p.work, p.includes, p.code, c.name, c.short, c.origin].join(' ').toLowerCase();
      return words.every((w) => hay.indexOf(w) > -1);
    });
  }
  function renderSearch(q) {
    const box = $('#search-results');
    if (!box) return;
    q = q.trim();
    if (!q) {
      box.innerHTML = '<p class="search__hint">Try “velvet”, “pink”, “cotton” or “sharara”.</p>';
      return;
    }
    const hits = searchProducts(q);
    if (!hits.length) {
      box.innerHTML = '<p class="search__hint">No suits found for “' + esc(q) + '”. Try another colour or fabric.</p>';
      return;
    }
    box.innerHTML = hits.slice(0, 9).map((p) => {
      const c = catById(p.cat) || {};
      return '<a class="search__hit" href="' + productUrl(p) + '">' + img(p.images[0], altFor(p)) +
        '<span><strong>' + esc(p.name) + '</strong><span>' + esc(c.short || '') + ' · ' + money(p.price) + '</span></span></a>';
    }).join('') + (hits.length > 9 ? '<a class="search__hint link-arrow" href="collection.html?q=' + encodeURIComponent(q) + '">See all ' + hits.length + ' results ' + I.arrow + '</a>' : '');
  }

  /* ---------- toast ---------- */
  let toastTimer = null;
  function toast(text, action) {
    const el = $('#toast');
    if (!el) return;
    el.innerHTML = '<span>' + esc(text) + '</span>' + (action ? '<button type="button" data-open="' + esc(action.open) + '">' + esc(action.label) + '</button>' : '');
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-on'), 3600);
  }

  /* ---------- events ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-open],[data-close],[data-wish],[data-bag-step],[data-bag-remove]');
    if (!t) return;
    if (t.hasAttribute('data-wish')) {
      e.preventDefault();
      const added = Wish.toggle(t.getAttribute('data-wish'));
      toast(added ? 'Saved to your wishlist' : 'Removed from your wishlist');
    } else if (t.hasAttribute('data-bag-step')) {
      Bag.change(Number(t.getAttribute('data-i')), Number(t.getAttribute('data-bag-step')));
    } else if (t.hasAttribute('data-bag-remove')) {
      Bag.remove(Number(t.getAttribute('data-bag-remove')));
    } else if (t.hasAttribute('data-open')) {
      e.preventDefault();
      const el = $('#toast');
      if (el) el.classList.remove('is-on');
      openPanel(t.getAttribute('data-open'));
    } else if (t.hasAttribute('data-close')) {
      closePanels();
    }
  });
  /* second photo of a card is only downloaded when someone hovers with a mouse */
  document.addEventListener('mouseover', (e) => {
    const card = e.target.closest && e.target.closest('.card');
    const alt = card && $('img[data-src]', card);
    if (alt) { alt.src = alt.getAttribute('data-src'); alt.removeAttribute('data-src'); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePanels(); });
  document.addEventListener('input', (e) => { if (e.target && e.target.id === 'search-input') renderSearch(e.target.value); });
  window.addEventListener('storage', (e) => {
    if (e.key === BAG_KEY || e.key === WISH_KEY) {
      delete mem[e.key];
      renderBag();
      syncWish();
      document.dispatchEvent(new CustomEvent('risham:wish'));
    }
  });

  /* ---------- go ---------- */
  renderChrome();
  renderBag();
  syncWish();

  window.Risham = {
    cfg: CFG, data: DATA, icons: I,
    $: $, $$: $$, esc: esc, money: money, img: img,
    catById: catById, productById: productById, productsIn: productsIn,
    sizesOf: sizesOf, offPct: offPct, productUrl: productUrl, catUrl: catUrl, altFor: altFor,
    Bag: Bag, Wish: Wish, wishBtn: wishBtn, syncWish: syncWish,
    waLink: waLink, orderMessage: orderMessage, helloMessage: helloMessage,
    priceHTML: priceHTML, cardHTML: cardHTML, searchProducts: searchProducts,
    reveal: reveal, toast: toast, openPanel: openPanel
  };
})();
