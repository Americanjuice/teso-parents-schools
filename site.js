// On preview hosts that serve files from raw.githubusercontent.com (which blocks media), load media from jsDelivr instead.
function mediaUrl(u){try{var a=new URL(u,document.baseURI);if(a.hostname==='raw.githubusercontent.com'){return a.href.replace('https://raw.githubusercontent.com/Americanjuice/teso-parents-schools/main/','https://cdn.jsdelivr.net/gh/Americanjuice/teso-parents-schools@main/');}return u;}catch(e){return u;}}
document.querySelectorAll('img[src]').forEach(function(i){var n=mediaUrl(i.getAttribute('src'));if(n!==i.getAttribute('src'))i.src=n;});
document.querySelectorAll('a.poster-link').forEach(function(a){a.href=mediaUrl(a.getAttribute('href'));});
document.querySelectorAll('video').forEach(function(v){var c=false;if(v.getAttribute('poster')){v.poster=mediaUrl(v.getAttribute('poster'));}
  v.querySelectorAll('source').forEach(function(s){var n=mediaUrl(s.getAttribute('src'));if(n!==s.getAttribute('src')){s.src=n;c=true;}});if(c)v.load();});
function toggleNav(b){var n=document.getElementById('nav');var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);}
document.querySelectorAll('#nav a').forEach(function(a){a.addEventListener('click',function(){document.getElementById('nav').classList.remove('open');});});
if(!window.TESO_REVIEW_MODE){var rb=document.getElementById('reviewBanner');if(rb)rb.remove();}
document.querySelectorAll('.ph').forEach(function(el){
  var src=el.getAttribute('data-src');
  if(src){el.style.backgroundImage='url('+mediaUrl(src)+')';el.classList.add('has-img');}
  else if(window.TESO_REVIEW_MODE){var s=document.createElement('span');s.className='ph-label';s.textContent='Photo needed: '+el.getAttribute('data-photo');el.appendChild(s);}
});

// Forms: each form on this site opens the visitor's own email app with a message
// addressed to tesoparents@gmail.com. No third-party form service is used.
var TESO_EMAIL = 'tesoparents@gmail.com';
var TESO_WHATSAPP = '256772851726';
function tesoBuildMessage(form){
  var lines = [];
  form.querySelectorAll('input[name],select[name],textarea[name]').forEach(function(f){
    var v = (f.value || '').trim();
    if (v) lines.push(f.name + ': ' + v);
  });
  return lines.join('\n');
}
document.querySelectorAll('form[data-mailto-form]').forEach(function(form){
  form.addEventListener('submit', function(e){
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    var subject = form.getAttribute('data-subject') || 'Website message';
    var body = tesoBuildMessage(form);
    var mail = 'mailto:' + TESO_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    var box = form.querySelector('.form-result');
    if (box) {
      box.hidden = false;
      var sum = box.querySelector('.form-summary');
      if (sum) sum.value = 'To: ' + TESO_EMAIL + '\nSubject: ' + subject + '\n\n' + body;
      var oe = box.querySelector('.open-email'); if (oe) oe.href = mail;
      var wa = box.querySelector('.send-whatsapp'); if (wa) wa.href = 'https://wa.me/' + TESO_WHATSAPP + '?text=' + encodeURIComponent(subject + '\n\n' + body);
      var st = box.querySelector('.copy-status'); if (st) st.textContent = '';
    }
    window.location.href = mail;
  });
  var copy = form.querySelector('.copy-summary');
  if (copy) copy.addEventListener('click', function(){
    var sum = form.querySelector('.form-summary');
    var st = form.querySelector('.copy-status');
    function done(ok){ if (st) st.textContent = ok ? 'Copied. Now paste it into an email or WhatsApp message.' : 'Please select the message above and copy it.'; }
    function fallback(){ try { sum.focus(); sum.select(); done(document.execCommand('copy')); } catch (err) { done(false); } }
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(sum.value).then(function(){ done(true); }, fallback); }
    else fallback();
  });
});
function tesoApplyInterest(v){
  var sel = document.querySelector('#donor-form select[name="I\'m interested in"]');
  if (!sel || !v) return;
  var found = false;
  Array.prototype.forEach.call(sel.options, function(o){ if (o.text === v) { sel.value = o.value; found = true; } });
  if (!found) { var o = document.createElement('option'); o.text = v; sel.add(o); sel.value = v; }
}
document.querySelectorAll('[data-interest]').forEach(function(a){ a.addEventListener('click', function(){
  var v = a.getAttribute('data-interest');
  try { sessionStorage.setItem('tesoInterest', v); } catch (e) {}
  tesoApplyInterest(v);
}); });
try { tesoApplyInterest(sessionStorage.getItem('tesoInterest')); } catch (e) {}
