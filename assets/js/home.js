/* RISHAM.IN — home page */
(function () {
  'use strict';
  const R = window.Risham;
  if (!R) return;
  const D = R.data;
  const CFG = R.cfg;
  const esc = R.esc;

  /* hero numbers + the little "seen here" chip */
  R.$$('[data-stat="cats"]').forEach((el) => { el.textContent = D.categories.length; });
  R.$$('[data-stat="products"]').forEach((el) => { el.textContent = D.products.length; });
  const chip = R.$('[data-chip]');
  if (chip) {
    const p = R.productById(chip.getAttribute('data-chip'));
    if (p) {
      R.$('strong', chip).textContent = p.name;
      R.$('[data-chip-price]', chip).textContent = R.money(p.price);
    } else {
      chip.hidden = true;
    }
  }

  /* marquee (content repeated so the loop is seamless) */
  const marquee = R.$('#marquee');
  if (marquee) {
    const words = D.categories.map((c) => '<span>' + esc(c.name) + '</span>').join('');
    marquee.innerHTML = words + words + words + words;
  }

  /* shop-by-tradition tiles */
  const tiles = R.$('#tiles');
  if (tiles) {
    tiles.innerHTML = D.categories.map((c, i) => {
      return '<a class="tile" href="' + R.catUrl(c.id) + '" data-reveal style="transition-delay:' + i * 70 + 'ms">' +
        '<div class="tile__img arch">' + R.img(c.tile || c.cover, 'Model wearing a ' + c.short + ' suit') + '</div>' +
        '<h3 class="tile__name">' + esc(c.short) + '</h3>' +
        '<p class="tile__meta">' + esc(c.origin) + '</p></a>';
    }).join('');
  }

  /* one section per tradition: a cover portrait + suits */
  const trads = R.$('#traditions');
  if (trads) {
    trads.innerHTML = D.categories.map((c, i) => {
      const all = R.productsIn(c.id);
      const picks = all.filter((p) => p.images[0] !== c.cover).slice(0, 4);
      const no = String(i + 1).padStart(2, '0');
      return '<section class="trad' + (i % 2 ? ' trad--flip' : '') + '" id="' + esc(c.id) + '" aria-labelledby="h-' + esc(c.id) + '">' +
        '<div class="wrap trad__in">' +
          '<a class="trad__cover" href="' + R.catUrl(c.id) + '" data-reveal>' +
            '<div class="trad__frame arch">' + R.img(c.cover, 'Model wearing a ' + c.short + ' suit — ' + c.tagline, { sizes: '(max-width: 860px) 90vw, 520px' }) + '</div>' +
            '<span class="trad__tag">Shop ' + esc(c.short) + ' ' + R.icons.arrow + '</span>' +
          '</a>' +
          '<div class="trad__body">' +
            '<div class="trad__head" data-reveal>' +
              '<div><span class="eyebrow">' + no + ' — ' + esc(c.origin) + '</span>' +
              '<h2 class="h2" id="h-' + esc(c.id) + '">' + esc(c.name) + '</h2>' +
              '<p>' + esc(c.desc) + '</p></div>' +
              '<a class="link-arrow" href="' + R.catUrl(c.id) + '">View all ' + all.length + ' ' + R.icons.arrow + '</a>' +
            '</div>' +
            '<div class="grid grid--3">' + picks.map((p, k) => R.cardHTML(p, k)).join('') + '</div>' +
          '</div>' +
        '</div></section>';
    }).join('');
  }

  /* promise points */
  const promises = R.$('#promises');
  if (promises) {
    promises.innerHTML = (CFG.promises || []).map((x, i) =>
      '<div class="promise__item" data-reveal style="transition-delay:' + i * 80 + 'ms"><i>' + String(i + 1).padStart(2, '0') + '</i>' +
      '<h3>' + esc(x.title) + '</h3><p>' + esc(x.text) + '</p></div>').join('');
  }

  /* follow band */
  const cta = R.$('#follow-cta');
  if (cta) {
    cta.innerHTML =
      (CFG.facebook ? '<a class="btn btn--wine" href="' + esc(CFG.facebook) + '" target="_blank" rel="noopener">' + R.icons.fb + ' Follow on Facebook</a>' : '') +
      '<a class="btn btn--wa" href="' + R.waLink(R.helloMessage()) + '" target="_blank" rel="noopener">' + R.icons.wa + ' Chat on WhatsApp</a>';
  }
  const faces = R.$('#follow-faces');
  if (faces) {
    const picks = ['sharara/jamuni-2.jpg', 'punjabi/laali-1.jpg', 'anarkali/mehfil-1.jpg', 'jaipuri/phool-1.jpg'];
    faces.innerHTML = picks.map((f) => '<div class="arch">' + R.img(f, 'Model wearing a Risham suit') + '</div>').join('');
  }

  R.syncWish();
  R.reveal();
})();
