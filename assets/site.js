(function(){var b=document.getElementById('burger'),m=document.getElementById('mnav');if(!b||!m)return;
b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
m.addEventListener('click',function(e){if(e.target.tagName==='A'){m.classList.remove('open');b.setAttribute('aria-expanded','false');}});
window.addEventListener('resize',function(){if(window.innerWidth>900){m.classList.remove('open');b.setAttribute('aria-expanded','false');}});})();
