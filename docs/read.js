const $=s=>document.querySelector(s),root=document.documentElement;
const remember=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
function theme(night){
 root.dataset.sky=night?'night':'day';
 let label=night?'日间模式':'夜间模式';
 $('#mode').title=label;
 $('#mode').setAttribute('aria-label',label);
 $('#mode use').setAttribute('href',night?'#sun':'#moon');
 $('meta[name=theme-color]').content=night?'#171a2a':'#fdfbf9';
}
theme(root.dataset.sky==='night');
$('#mode').onclick=()=>{theme(root.dataset.sky!=='night');remember('sky',root.dataset.sky)};
function fontState(){
 for(const b of document.querySelectorAll('.choices button')){
  b.setAttribute('aria-pressed',b.dataset.opt?b.dataset.opt===(root.dataset.size||'medium'):b.dataset.face===(root.dataset.font||'serif'));
 }
}
try{root.dataset.font=localStorage.readFace||'serif'}catch{}
fontState();
for(const b of document.querySelectorAll('.choices button'))b.onclick=()=>{
 if(b.dataset.opt){root.dataset.size=b.dataset.opt;remember('typeSize',b.dataset.opt)}
 else{root.dataset.font=b.dataset.face;remember('readFace',b.dataset.face)}
 fontState()
};
{
 const button='#font',id='#prefs';
 let d=$(id);$(button).onclick=()=>d.showModal();
 d.querySelector('button').onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d){const box=d.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)d.close()}}
}

// Use the current edition of the contents when leaving an essay.
const contentsUrl = '/?v=8';
for (const link of document.querySelectorAll('header a[href="/"], footer a[href="/"], header a[href^="/?v="], footer a[href^="/?v="]')) {
  link.setAttribute('href', contentsUrl);
}

// Back/forward navigation can restore a contents page from before publication.
window.addEventListener('pageshow', () => {
  if (document.querySelector('.entries') && (!document.getElementById('parents-title') || document.querySelector('.story[aria-labelledby="prayer-title"] .byline span')?.textContent === '祷告')
      && location.search !== '?v=8') {
    location.replace(contentsUrl + location.hash);
  }
});
