/* RISHAM.IN — product page  (product.html?id=<product id>) */
(function () {
  'use strict';
  const R = window.Risham;
  if (!R) return;
  const esc = R.esc;
  const CFG = R.cfg;
  const domain = CFG.domain || 'Risham.in';

  const root = R.$('#product');
  const p = R.productById(new URLSearchParams(location.search).get('id'));

  if (!p) {
    document.title = 'Suit not found | ' + domain;
    root.innerHTML = '<div class="wrap"><div class="empty" style="padding-block:96px"><h3>We could not find that suit</h3>' +
      '<p>It may have sold out or the link may be old. Have a look at the full collection instead.</p>' +
      '<a class="btn btn--wine" href="collection.html">View all suits</a></div></div>';
    return;
  }

  const c = R.catById(p.cat) || { id: '', name: 'Suits', short: 'Suits' };
  const sizes = R.sizesOf(p);
  const alt = R.altFor(p);
  let size = sizes.length === 1 ? sizes[0] : '';
  let qty = 1;

  document.title = p.name + ' — ' + c.name + ' | ' + domain;
  const meta = R.$('meta[name="description"]');
  if (meta) meta.setAttribute('content', p.name + ' — ' + p.desc);

  const spec = (label, value) => (value ? '<div><dt>' + label + '</dt><dd>' + esc(value) + '</dd></div>' : '');
  const multi = p.images.length > 1;

  root.innerHTML =
    '<div class="wrap pdp__crumbs"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span>' +
      '<a href="' + R.catUrl(c.id) + '">' + esc(c.name) + '</a><span aria-hidden="true">/</span><span>' + esc(p.name) + '</span></nav></div>' +
    '<div class="wrap pdp">' +
      '<div class="gallery' + (multi ? '' : ' gallery--single') + '">' +
        (multi ? '<div class="gallery__thumbs">' + p.images.map((f, i) =>
          '<button class="gallery__thumb" type="button" data-thumb="' + i + '" aria-current="' + (i === 0) + '" aria-label="Show photo ' + (i + 1) + '">' + R.img(f, '') + '</button>').join('') + '</div>' : '') +
        '<div class="gallery__main" id="gallery-main">' + R.img(p.images[0], alt, { eager: true, sizes: '(max-width: 860px) 100vw, 640px' }) +
          (p.badge ? '<span class="badge">' + esc(p.badge) + '</span>' : '') + R.wishBtn(p) + '</div>' +
      '</div>' +

      '<div class="pinfo">' +
        '<a class="pinfo__cat" href="' + R.catUrl(c.id) + '">' + esc(c.name) + '</a>' +
        '<h1>' + esc(p.name) + '</h1>' +
        R.priceHTML(p) +
        '<p class="pinfo__tax">Inclusive of all taxes</p>' +
        '<p class="pinfo__desc">' + esc(p.desc) + '</p>' +

        '<div class="pinfo__label" id="size-label">Select size <span id="size-hint">' + (size ? esc(size) : 'Not sure? Ask us on WhatsApp') + '</span></div>' +
        '<fieldset class="sizes" aria-labelledby="size-label">' + sizes.map((s) =>
          '<label><input type="radio" name="size" value="' + esc(s) + '"' + (s === size ? ' checked' : '') + '><span>' + esc(s) + '</span></label>').join('') + '</fieldset>' +

        '<div class="pinfo__buy">' +
          '<div class="qty qty--lg"><button type="button" data-qty="-1" aria-label="Decrease quantity">−</button>' +
            '<output id="qty" aria-label="Quantity">1</output>' +
            '<button type="button" data-qty="1" aria-label="Increase quantity">+</button></div>' +
          '<button class="btn btn--wine" type="button" id="add">Add to bag</button>' +
          '<a class="btn btn--wa" id="wa-buy" href="' + R.waLink(R.helloMessage()) + '" target="_blank" rel="noopener">' + R.icons.wa + ' Order on WhatsApp</a>' +
        '</div>' +

        ((CFG.assurances || []).length ? '<ul class="pinfo__assure">' + CFG.assurances.map((a) => '<li>' + R.icons.check + '<span>' + esc(a) + '</span></li>').join('') + '</ul>' : '') +

        '<dl class="specs">' +
          spec('Colour', p.colour) + spec('Fabric', p.fabric) + spec('Work', p.work) + spec('Set includes', p.includes) +
          spec('Sizes', sizes.join(' · ')) + spec('Product code', p.code) +
        '</dl>' +
        '<p class="pinfo__fine">Colours can look slightly different on screen depending on lighting and your display.</p>' +
      '</div>' +
    '</div>';

  /* gallery */
  const main = R.$('#gallery-main img');
  R.$$('[data-thumb]', root).forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = p.images[Number(btn.getAttribute('data-thumb'))];
      const thumb = R.$('img', btn);
      main.srcset = thumb.getAttribute('srcset');
      main.src = thumb.getAttribute('src');
      main.style.objectPosition = thumb.style.objectPosition;
      main.alt = alt;
      R.$$('[data-thumb]', root).forEach((b) => b.setAttribute('aria-current', String(b === btn)));
      void f;
    });
  });

  /* size + quantity */
  const hint = R.$('#size-hint');
  R.$$('input[name="size"]', root).forEach((input) => {
    input.addEventListener('change', () => { size = input.value; hint.textContent = size; hint.style.color = ''; });
  });
  const qtyOut = R.$('#qty');
  R.$$('[data-qty]', root).forEach((btn) => {
    btn.addEventListener('click', () => {
      qty = Math.max(1, Math.min(20, qty + Number(btn.getAttribute('data-qty'))));
      qtyOut.textContent = qty;
    });
  });
  function needSize() {
    if (size) return false;
    hint.textContent = 'Please choose a size first';
    hint.style.color = 'var(--wine)';
    R.$('.sizes', root).scrollIntoView({ block: 'center', behavior: 'smooth' });
    R.toast('Please choose a size first');
    return true;
  }

  R.$('#add').addEventListener('click', () => {
    if (needSize()) return;
    R.Bag.add(p.id, size, qty);
    R.toast('Added to your bag', { open: 'bag', label: 'View bag' });
  });
  R.$('#wa-buy').addEventListener('click', (e) => {
    if (needSize()) { e.preventDefault(); return; }
    e.currentTarget.href = R.waLink(R.orderMessage([{ id: p.id, size: size, qty: qty }]));
  });

  /* more from this tradition */
  const others = R.productsIn(p.cat).filter((x) => x.id !== p.id).slice(0, 4);
  const related = R.$('#related');
  if (others.length && related) {
    related.hidden = false;
    related.innerHTML = '<div class="wrap">' +
      '<div class="section__head" data-reveal><span class="eyebrow eyebrow--center">Keep looking</span>' +
      '<h2>More <em>' + esc(c.short) + '</em> suits</h2></div>' +
      '<div class="grid grid--4">' + others.map((x, i) => R.cardHTML(x, i)).join('') + '</div>' +
      '<div class="steps__cta" data-reveal><a class="link-arrow" href="' + R.catUrl(c.id) + '">View all ' + esc(c.name) + ' ' + R.icons.arrow + '</a></div>' +
    '</div>';
  }

  R.syncWish();
  R.reveal();
})();
