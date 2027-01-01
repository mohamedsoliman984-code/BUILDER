const form = document.getElementById("rfq-form");
if (form) {
  const status = document.getElementById("form-status");
  const isArabic = document.documentElement.lang === "ar";
  const messages = isArabic
    ? {
        sending: "جارٍ إرسال طلبك...",
        success: status?.dataset.message || "تم استلام طلبك، وسنتواصل معك قريبًا.",
        failure: "تعذر إرسال الطلب الآن. تحقق من الاتصال وحاول مرة أخرى.",
      }
    : {
        sending: "Sending your request...",
        success: status?.dataset.message || "Your request has been received. We will contact you soon.",
        failure: "Your request could not be sent. Please check your connection and try again.",
      };
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const button = form.querySelector('button[type="submit"]');
    if (!button) return;
    button.disabled = true;
    if (status) status.textContent = messages.sending;
    try {
      const response = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error("Request failed: " + response.status);
      if (status) status.textContent = messages.success;
      form.reset();
    } catch {
      if (status) status.textContent = messages.failure;
    } finally {
      button.disabled = false;
    }
  });
}
