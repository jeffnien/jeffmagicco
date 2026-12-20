const toggle=document.getElementById('menu-toggle'), nav=document.getElementById('main-nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'關閉選單':'開啟選單');});nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}})}
if(toggle&&nav){document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','開啟選單');toggle.focus()}});document.addEventListener('click',event=>{if(nav.classList.contains('open')&&!event.target.closest('.site-header')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','開啟選單')}})}

const file=location.pathname.split("/").pop().replace(/\.html$/,"")||"index"; document.querySelectorAll(".local-tabs a").forEach(a=>{if(a.getAttribute("href").replace(".html","")===file)a.setAttribute("aria-current","page")});

// Keep the original page links as a fallback for browsers without modal dialogs.
const reelLinks = document.querySelectorAll('main a[href="videos.html"]:is(.secondary,.showcase-media,.text-link)');
if (reelLinks.length && typeof HTMLDialogElement !== 'undefined' && HTMLDialogElement.prototype.showModal) {
  const dialog = document.createElement('dialog');
  dialog.className = 'reel-dialog';
  dialog.setAttribute('aria-label','演出精華');
  dialog.innerHTML = `<div class="reel-heading"><strong>演出精華</strong>
    <button type="button" aria-label="關閉影片" autofocus>×</button></div>
    <video playsinline controls preload="none" aria-label="粘仕杰演出精華"></video>
    <p hidden>影片暫時無法播放，請<a href="https://jeffnien.github.io/jeffmagicco/showreel-720.mp4" target="_blank" rel="noopener">另開影片</a>。</p>`;
  document.body.append(dialog);
  const video = dialog.querySelector('video');
  const notice = dialog.querySelector('p');
  const close = () => { video.pause(); dialog.close(); };
  dialog.querySelector('button').addEventListener('click',close);
  dialog.addEventListener('click',event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) close();
  });
  dialog.addEventListener('close',() => {
    if (dialog.open) return;
    video.pause();
    video.removeAttribute('src');
    video.load();
    document.documentElement.classList.remove('reel-open');
  });
  video.addEventListener('error',() => { if (dialog.open) notice.hidden = false; });
  reelLinks.forEach(link => {
    link.setAttribute('aria-haspopup','dialog');
    link.addEventListener('click',event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      notice.hidden = true;
      dialog.showModal();
      document.documentElement.classList.add('reel-open');
      video.poster = 'showreel-poster.webp';
      video.src = notice.querySelector('a').href;
      video.play().catch(() => { if (video.error && dialog.open) notice.hidden = false; });
    });
  });
}
