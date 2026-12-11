/* ============================================================
   إعدادات الربط بالسيرفر (الباك اند)
   - لو الموقع والسيرفر على نفس الدومين (مثلاً كله على Render): سيب القيمة فاضية "".
   - لو الواجهة على GitHub Pages والسيرفر على Render: حط رابط السيرفر هنا، مثال:
       window.SF_API_BASE = "https://stars-restaurant.onrender.com";
   ============================================================ */
window.SF_API_BASE = "";

/* ============================================================
   تحويل الزائر على النسخة المحدّثة من الموقع
   النسخة القديمة على GitHub Pages فيها صور أطباق غلط، فالنسخة
   الحالية بتحوّل كل صفحة على العنوان الجديد بنفس المسار:
   https://stars-restaurant.vercel.app
   ============================================================ */
(function () {
  var NEW_SITE = 'https://stars-restaurant.vercel.app';
  if (location.hostname === 'alqtahmd075-sys.github.io') {
    var path = location.pathname.replace(/^\/food/, '') || '/index.html';
    location.replace(NEW_SITE + path + location.search + location.hash);
  }
})();
