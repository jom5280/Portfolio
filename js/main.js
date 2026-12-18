var b=document.getElementById('burger'),m=document.getElementById('menu');
if(b&&m){b.onclick=function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)};m.onclick=function(e){if(e.target.tagName=='A')m.classList.remove('open')}}
var cf=document.getElementById('cf');
var q=new URLSearchParams(location.search).get('service'),mp={monthly:'Monthly creative support',branding:'Branding & packaging project',whitelabel:'White-label creative production'};if(cf&&q&&mp[q])cf.elements.s.value=mp[q];
if(cf)cf.onsubmit=function(e){e.preventDefault();var f=cf.elements;location.href='mailto:info@madobrands.in?subject='+encodeURIComponent(f.s.value+' enquiry from '+f.n.value)+'&body='+encodeURIComponent(f.m.value+'\n\n'+f.n.value+' <'+f.e.value+'>')};
