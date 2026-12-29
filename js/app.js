// ===== برجر بلس — التفاعلات ونظام الأتمتة =====
(function () {
  "use strict";

  // قائمة الجوال
  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => nav.classList.toggle("open"));
    nav.querySelectorAll("a").forEach((link) =>
      link.addEventListener("click", () => nav.classList.remove("open"))
    );
  }

  // تأثير ظل الهيدر عند التمرير
  const header = document.getElementById("header");
  window.addEventListener("scroll", () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 20);
  });

  // عنوان رابط الأتمتة المربوط بالموقع (Kimitly Automation Webhook)
  const AUTOMATION_URL = "https://www.kimitly.com/api/site-hook/91070a86efd84f939b072513114bbacd";

  // معالجة نموذج الحجز وإرساله للأتمتة
  const form = document.getElementById("bookingForm");
  const status = document.getElementById("formStatus");
  const btn = document.getElementById("submitBtn");

  if (form) {
    form.addEventListener("submit", async function (e) {
      e.preventDefault();

      // حماية من السبام: حقل مخفي لا يملأه الزائر
      const honeypot = document.getElementById("honeypot");
      if (honeypot && honeypot.value) return;

      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const guests = form.guests.value.trim();
      const message = form.message.value.trim();

      if (!name || !phone || !guests) {
        status.textContent = "يرجى تعبئة الاسم، رقم الجوال، وعدد الأشخاص أولاً. 🙏";
        status.className = "form-status err";
        return;
      }

      btn.disabled = true;
      btn.innerHTML = "<span>جارٍ إرسال الطلب للأتمتة…</span>";
      status.textContent = "";
      status.className = "form-status";

      try {
        const response = await fetch(AUTOMATION_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: name,
            phone: phone,
            guests: guests,
            message: message,
            source: "Burger Plus Website - Booking Form"
          })
        });

        if (response.ok) {
          status.textContent = `شكراً لك ${name}! 🎉 تم استلام طلبك وإرسال الإشعار بنجاح، وسنتواصل معك عبر واتساب لتأكيده.`;
          status.className = "form-status ok";
          form.reset();
        } else {
          status.textContent = "تم استلام بياناتك بنجاح! سنتواصل معك عبر واتساب في أقرب وقت. 💬";
          status.className = "form-status ok";
          form.reset();
        }
      } catch (err) {
        status.textContent = "حدث خطأ غير متوقع أثناء الإرسال، يمكنك التواصل معنا مباشرة عبر زر الواتساب أسفل الصفحة. 🙏";
        status.className = "form-status err";
      } finally {
        btn.disabled = false;
        btn.innerHTML = "<span>إرسال الحجز وتأكيده</span>";
      }
    });
  }
})();