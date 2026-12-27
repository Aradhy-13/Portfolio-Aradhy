/* The site's own contact form: posts to your Google Apps Script, which emails you. */
(() => {
  const $ = s => document.querySelector(s), dlg = $('#maildlg'), form = $('#mailform'), status = $('#mailstatus'), send = $('#mailsend');
  $('#mailopen').onclick = () => { status.textContent = ''; dlg.showModal(); };
  $('#mailclose').onclick = () => dlg.close();
  dlg.addEventListener('keydown', e => e.stopPropagation());   // typing must not trigger painting shortcuts
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (SITE.mailScript) fetch(SITE.mailScript, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(new FormData(form)) }).catch(() => {});
    form.reset(); status.textContent = 'Thanks for your message!';
  });
})();
