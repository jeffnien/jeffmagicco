(()=>{
const dialog=document.querySelector('#zoom'),links=[...document.querySelectorAll('.gridshots a')],photo=dialog.querySelector('img');
if(!dialog.showModal)return;
let pos=0,start;
function show(n){pos=(n+links.length)%links.length;const a=links[pos];photo.src=a.href;photo.alt=a.firstElementChild.alt;dialog.querySelector('span').textContent=(pos+1)+' / '+links.length+'　'+a.nextElementSibling.textContent}
links.forEach((a,i)=>a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();show(i);dialog.showModal()});
dialog.querySelector('#exitzoom').onclick=()=>dialog.close();
dialog.querySelector('#prev').onclick=()=>show(pos-1);dialog.querySelector('#next').onclick=()=>show(pos+1);
dialog.onkeydown=e=>{if(e.key=='ArrowLeft')show(pos-1);if(e.key=='ArrowRight')show(pos+1)};
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
photo.ontouchstart=e=>{start=e.touches.length===1?e.touches[0].clientX:null};
photo.ontouchend=e=>{if(start===null)return;const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>55)show(pos-Math.sign(dx));start=null};
})();
