/* RISHAM.IN — collection page
   collection.html              → all suits
   collection.html?c=punjabi    → one tradition
   collection.html?c=wishlist   → saved suits
   collection.html?q=velvet     → search results                       */
(function () {
  'use strict';
  const R = window.Risham;
  if (!R) return;
  const D = R.data;
  const esc = R.esc;
  const domain = R.cfg.domain || 'Risham.in';

  const params = new URLSearchParams(location.search);
  const q = (params.get('q') || '').trim();
  const cid = params.get('c') || '';
  const cat = R.catById(cid);
  const isWish = cid === 'wishlist';
  let sort = 'featured';

  const banner = R.$('#banner');
  const toolbar = R.$('#toolbar');
  const grid = R.$('#grid');
  const count = R.$('#count');

  function source() {
    if (cat) return R.productsIn(cat.id);
    if (isWish) return R.Wish.ids().map(R.productById).filter(Boolean);
    if (q) return R.searchProducts(q);
    return D.products.slice();
  }

  function sorted(list) {
    const out = list.slice();
    if (sort === 'low') out.sort((a, b) => a.price - b.price);
    else if (sort === 'high') out.sort((a, b) => b.price - a.price);
    else if (sort === 'off') out.sort((a, b) => R.offPct(b) - R.offPct(a));
    return out;
  }

  /* ---------- banner (always with a face) ---------- */
  function trio(files) {
    return '<div class="cbanner__trio">' + files.map((f) => '<div class="arch">' + R.img(f, 'Model wearing a Risham suit', { eager: true }) + '</div>').join('') + '</div>';
  }
  const crumbs = (label) => '<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span>' +
    (label ? '<a href="collection.html">Suits</a><span aria-hidden="true">/</span><span>' + esc(label) + '</span>' : '<span>Suits</span>') + '</nav>';

  function renderBanner() {
    let text;
    let visual;
    if (cat) {
      const n = R.productsIn(cat.id).length;
      document.title = cat.name + ' | ' + domain;
      text = crumbs(cat.short) +
        '<h1>' + esc(cat.name) + '</h1>' +
        '<p>' + esc(cat.desc) + '</p>' +
        '<div class="cbanner__meta"><span>' + esc(cat.origin) + '</span><span>' + n + ' styles</span><span>' + esc(cat.tagline) + '</span></div>';
      visual = '<div class="cbanner__img arch">' + R.img(cat.cover, 'Model wearing a ' + cat.short + ' suit', { eager: true, sizes: '(max-width: 860px) 90vw, 480px' }) + '</div>';
    } else if (isWish) {
      document.title = 'Your Wishlist | ' + domain;
      text = crumbs('Wishlist') + '<h1>Your <em>Wishlist</em></h1><p>The suits you have saved, all in one place. Add them to your bag whenever you are ready.</p>';
      visual = trio(['anarkali/marjaan-1.jpg', 'sharara/rani-2.jpg', 'jaipuri/slate-1.jpg']);
    } else if (q) {
      document.title = 'Search: ' + q + ' | ' + domain;
      text = crumbs('Search') + '<h1>Results for <em>“' + esc(q) + '”</em></h1><p>Suits matching your search across every tradition.</p>';
      visual = trio(['punjabi/laali-2.jpg', 'pakistani/neelam-1.jpg', 'lucknowi/zeenat-2.jpg']);
    } else {
      document.title = 'All Suits | ' + domain;
      text = crumbs('') + '<h1>All <em>Suits</em></h1><p>Every suit from all ' + D.categories.length + ' traditions in one place — Punjabi to Pakistani, Lucknowi to Jaipuri.</p>' +
        '<div class="cbanner__meta"><span>' + D.products.length + ' designs</span><span>' + D.categories.length + ' traditions</span></div>';
      visual = trio(['pakistani/gulnaar-2.jpg', 'sharara/rani-2.jpg', 'lucknowi/pista-1.jpg']);
    }
    banner.innerHTML = '<div class="wrap cbanner__in"><div class="cbanner__text">' + text + '</div>' + visual + '</div>';
  }

  /* ---------- filter chips + sort ---------- */
  function renderToolbar() {
    const cur = (on) => (on ? ' aria-current="page"' : '');
    toolbar.innerHTML = '<div class="wrap toolbar__in">' +
      '<nav class="chips" aria-label="Filter by tradition">' +
        '<a class="chip" href="collection.html"' + cur(!cat && !isWish && !q) + '>All Suits</a>' +
        D.categories.map((c) => '<a class="chip" href="' + R.catUrl(c.id) + '"' + cur(cat && cat.id === c.id) + '>' + esc(c.short) + '</a>').join('') +
      '</nav>' +
      '<label class="select"><span>Sort</span><select id="sort" aria-label="Sort suits">' +
        '<option value="featured">Featured</option>' +
        '<option value="low">Price: low to high</option>' +
        '<option value="high">Price: high to low</option>' +
        '<option value="off">Biggest discount</option>' +
      '</select></label></div>';
    R.$('#sort').addEventListener('change', (e) => { sort = e.target.value; renderGrid(); });
    const active = R.$('.chip[aria-current]', toolbar);
    if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest', inline: 'center' });
  }

  /* ---------- grid ---------- */
  function renderGrid() {
    const list = sorted(source());
    count.textContent = list.length + (list.length === 1 ? ' suit' : ' suits');
    if (!list.length) {
      count.textContent = '';
      grid.style.display = 'block';
      grid.innerHTML = isWish
        ? '<div class="empty"><h3>Nothing saved yet</h3><p>Tap the heart on any suit to keep it here for later.</p><a class="btn btn--wine" href="collection.html">Browse all suits</a></div>'
        : '<div class="empty"><h3>No suits found</h3><p>Try a different colour, fabric or tradition.</p><a class="btn btn--wine" href="collection.html">View all suits</a></div>';
      return;
    }
    grid.style.display = '';
    grid.innerHTML = list.map((p, i) => R.cardHTML(p, i)).join('');
    R.syncWish();
    R.reveal(grid);
  }

  renderBanner();
  renderToolbar();
  renderGrid();
  if (isWish) document.addEventListener('risham:wish', renderGrid);
})();
