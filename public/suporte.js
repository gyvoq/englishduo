(function () {
  'use strict';
  if (document.getElementById('supBubble')) return;

  var NUMERO = '5512982294991'; // 55 (Brasil) + 12 (DDD) + 98229-4991
  var MSG = 'Olá! Preciso de ajuda com o EnglishDuo.';
  var URL = 'https://wa.me/' + NUMERO + '?text=' + encodeURIComponent(MSG);

  var css =
    '#supBubble{position:fixed;right:16px;bottom:calc(var(--tab-h,64px) + 16px + env(safe-area-inset-bottom));z-index:40;' +
    'display:flex;align-items:center;gap:10px;height:56px;min-width:56px;padding:0 16px;border-radius:999px;' +
    'background:#25D366;color:#fff;text-decoration:none;font:700 .9375rem "Geist",ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;' +
    'box-shadow:0 6px 20px rgba(0,0,0,.22);transition:transform .15s,background-color .15s,box-shadow .15s;-webkit-tap-highlight-color:transparent}' +
    '#supBubble:active{transform:scale(.95)}' +
    '#supBubble:focus-visible{outline:3px solid #0D0D0D;outline-offset:3px}' +
    '#supBubble svg{width:28px;height:28px;flex:none;fill:currentColor}' +
    '#supBubble .sup-t{display:none;white-space:nowrap}' +
    '@media(hover:hover){#supBubble:hover{background:#1EBE5A;box-shadow:0 8px 24px rgba(0,0,0,.28)}}' +
    '@media(min-width:900px){#supBubble{right:24px;bottom:24px}#supBubble .sup-t{display:inline}}' +
    'body[data-view="quiz"] #supBubble,body[data-view="chat"] #supBubble,body[data-view="lesson"] #supBubble{display:none}' +
    '.pdfv:not([hidden])~#supBubble,.layer:not([hidden])~#supBubble{display:none}' +
    '@media print{#supBubble{display:none}}';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var a = document.createElement('a');
  a.id = 'supBubble';
  a.href = URL;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.setAttribute('aria-label', 'Falar com o suporte no WhatsApp');
  a.innerHTML =
    '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.003 3C9.373 3 4 8.373 4 15c0 2.385.697 4.61 1.9 6.484L4 29l7.7-1.86A11.94 11.94 0 0 0 16.003 27C22.63 27 28 21.627 28 15S22.63 3 16.003 3zm0 21.8c-1.86 0-3.6-.5-5.1-1.37l-.37-.22-4.57 1.1 1.14-4.45-.24-.38A9.76 9.76 0 0 1 6.2 15c0-5.42 4.4-9.8 9.8-9.8 5.4 0 9.8 4.38 9.8 9.8 0 5.4-4.4 9.8-9.8 9.8zm5.37-7.34c-.3-.15-1.74-.86-2.01-.96-.27-.1-.47-.15-.66.15-.2.3-.76.96-.93 1.16-.17.2-.34.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.34.44-.51.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.66-1.6-.91-2.19-.24-.57-.48-.5-.66-.5h-.56c-.2 0-.52.07-.8.37-.27.3-1.03 1-1.03 2.45s1.06 2.84 1.2 3.04c.15.2 2.08 3.18 5.05 4.46.7.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.74-.71 1.98-1.4.25-.69.25-1.28.17-1.4-.07-.12-.27-.2-.57-.35z"/></svg>' +
    '<span class="sup-t">Suporte</span>';

  document.body.appendChild(a);
})();
