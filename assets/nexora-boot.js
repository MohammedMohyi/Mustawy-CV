/* NEXORA boot: applies saved theme/language before first paint (prevents flash). */
(function(){var d=document.documentElement,t,l;try{t=localStorage.getItem('nexora_theme');l=localStorage.getItem('nexora_lang');}catch(e){}
if(t!=='dark'&&t!=='light')t='light';l=l==='ar'?'ar':'en';
d.setAttribute('data-theme',t);d.setAttribute('lang',l);d.setAttribute('dir',l==='ar'?'rtl':'ltr');})();
