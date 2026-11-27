/* ---------------------------------------------------------------------------
 * TEMPORARY PRICING COMPONENT  —  added Nov 2026, intended to be short-lived.
 *
 * TO TURN IT OFF, pick either one:
 *   1. Set ENABLED to false on the next line, or
 *   2. Delete the <script src="assets/pricing.js"></script> line in index.html
 *      and delete this file.
 *
 * Nothing else on the site references it: all markup and styles live in here,
 * so removing it leaves no trace in index.html beyond that one script tag.
 * ------------------------------------------------------------------------- */
(function () {
  var ENABLED = true;

  if (!ENABLED) return;

  var host = document.getElementById('services');
  if (!host) return;

  var css = [
    '.pricing-block{margin-top:70px}',
    '.pricing-head{text-align:center;margin-bottom:34px}',
    '.pricing-head h3{font-family:"Orbitron",sans-serif;color:#fff;font-size:1.3rem;margin-bottom:12px}',
    '.pricing-flag{display:inline-block;font-family:"Orbitron",sans-serif;font-size:.58rem;letter-spacing:2.5px;color:var(--orange);border:1px solid rgba(247,147,26,.45);background:rgba(247,147,26,.08);padding:5px 14px;border-radius:999px;margin-bottom:16px}',
    '.pricing-head p{color:var(--grey);font-size:.94rem;max-width:640px;margin:0 auto}',
    '.pricing-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:24px;max-width:820px;margin:0 auto}',
    '.pricing-item{background:var(--card);border:1px solid #1f1f1f;border-radius:12px;padding:30px 28px;transition:.3s;display:flex;flex-direction:column}',
    '.pricing-item:hover{border-color:var(--orange);box-shadow:0 0 26px rgba(247,147,26,.16);transform:translateY(-4px)}',
    '.pricing-item .label{font-family:"Orbitron",sans-serif;font-size:.64rem;letter-spacing:2px;color:var(--orange);text-transform:uppercase;margin-bottom:16px}',
    '.pricing-item .amount{font-family:"Orbitron",sans-serif;color:#fff;font-size:1.75rem;line-height:1.15;margin-bottom:4px}',
    '.pricing-item .unit{color:var(--grey);font-size:.85rem;margin-bottom:16px}',
    '.pricing-item .detail{color:var(--light-grey);font-size:.9rem;flex:1}',
    '.pricing-note{text-align:center;color:var(--grey);font-size:.85rem;max-width:720px;margin:32px auto 0;line-height:1.7}',
    '.pricing-note a{color:var(--orange);text-decoration:none}',
    '.pricing-note a:hover{text-decoration:underline}',
    '@media(max-width:600px){.pricing-item .amount{font-size:1.5rem}}'
  ].join('');

  var style = document.createElement('style');
  style.setAttribute('data-pricing-component', '');
  style.textContent = css;
  document.head.appendChild(style);

  var items = [
    {
      label: 'Per module',
      amount: '&#8377;50,000',
      unit: 'per module',
      detail: 'Each module delivered against an agreed scope &mdash; built, tested and handed over.'
    },
    {
      label: 'Extra work &amp; annual maintenance',
      amount: '&#8377;5,000',
      unit: 'per hour',
      detail: 'One rate for both: changes beyond the agreed scope, and annual maintenance &mdash; support, dependency and security updates, and fixes.'
    }
  ];

  var html = '<div class="pricing-block">' +
    '<div class="pricing-head">' +
      '<h3>What It Costs</h3>' +
      '<span class="pricing-flag">BASE PRICE</span>' +
      '<p>Base pricing, and it moves with the requirement &mdash; scope, integrations and timelines all shift the number. Most engagements are built as a set of modules, so you can start with one and add the next when it earns its place.</p>' +
    '</div>' +
    '<div class="pricing-grid">';

  for (var i = 0; i < items.length; i++) {
    html += '<div class="pricing-item">' +
      '<div class="label">' + items[i].label + '</div>' +
      '<div class="amount">' + items[i].amount + '</div>' +
      '<div class="unit">' + items[i].unit + '</div>' +
      '<div class="detail">' + items[i].detail + '</div>' +
    '</div>';
  }

  html += '</div>' +
    '<p class="pricing-note">These are base prices and may be revised to suit the requirement. All figures in INR and exclusive of taxes. Scope, timelines and the final number are agreed in writing before work starts &mdash; <a href="#contact">tell us what you need</a> and we will put a quote against it.</p>' +
  '</div>';

  var wrap = document.createElement('div');
  wrap.innerHTML = html;
  host.appendChild(wrap.firstChild);
})();
