{
const PHONE = '966556149499';
const wa = t => 'https://wa.me/' + PHONE + (t ? '?text=' + encodeURIComponent(t) : '');
document.querySelectorAll('.js-num').forEach(e => e.textContent = '0556149499');
document.querySelectorAll('.js-tel').forEach(e => e.href = 'tel:+' + PHONE);
document.querySelectorAll('.js-wa').forEach(e => { e.href = wa('السلام عليكم، أبغى أحجز ' + document.querySelector('h1').textContent); e.target = '_blank'; e.rel = 'noopener'; });
document.querySelectorAll('[data-scene]').forEach(e => { if (window.SCENES && SCENES[e.dataset.scene]) e.innerHTML = SCENES[e.dataset.scene]; });
const yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();
const fs = document.getElementById('fSvcs'); if (fs) fs.innerHTML = "<li><a href=\"ac-cleaning-jeddah.html\">تنظيف مكيفات وشحن فريون</a></li><li><a href=\"majlis-cleaning-jeddah.html\">تنظيف مجالس وكنب</a></li><li><a href=\"carpet-cleaning-jeddah.html\">تنظيف موكيت وسجاد</a></li><li><a href=\"apartment-cleaning-jeddah.html\">تنظيف شقق</a></li><li><a href=\"villa-cleaning-jeddah.html\">تنظيف فلل</a></li><li><a href=\"mosque-cleaning-jeddah.html\">تنظيف مساجد</a></li><li><a href=\"yard-cleaning-jeddah.html\">تنظيف الحوش والحديقة</a></li><li><a href=\"pigeon-control-jeddah.html\">تركيب طارد الحمام</a></li>";
const f = document.getElementById('f');
if (f) f.addEventListener('submit', e => {
 e.preventDefault();
 const v = id => document.getElementById(id).value.trim(), err = document.getElementById('fErr'), done = document.getElementById('fDone');
 const ph = v('fPhone').replace(/[^\d+]/g, '');
 if (ph.length < 9) { err.textContent = 'اكتب رقم جوال صحيح'; return; }
 if (!v('fArea')) { err.textContent = 'اختر الحي'; return; }
 err.textContent = '';
 const msg = 'السلام عليكم، طلب حجز من موقع البيت اللامع\n' + (v('fName') ? 'الاسم: ' + v('fName') + '\n' : '') + 'الجوال: ' + ph + '\nالخدمة: ' + v('fSvc') + '\nالموقع: ' + v('fArea') + (v('fNote') ? '\nملاحظات: ' + v('fNote') : '');
 const url = wa(msg);
 done.innerHTML = 'طلبك جاهز. إذا ما انفتح واتساب <a target="_blank" rel="noopener">اضغط هنا لإرساله</a>.';
 done.querySelector('a').href = url; done.classList.add('on');
 if (window.gtag) gtag('event','generate_lead'); try { window.open(url, '_blank'); } catch (x) {}
});
document.addEventListener('click', e => { const a = e.target.closest('a'); if (!a || !window.gtag) return; if (a.href.startsWith('tel:')) gtag('event', 'call_click'); else if (a.href.includes('wa.me')) gtag('event', 'whatsapp_click'); });
}
