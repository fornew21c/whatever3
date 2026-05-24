(function () {
  "use strict";

  const form = document.getElementById("consultForm");
  const note = document.getElementById("formNote");
  const interestSelect = document.getElementById("interest");

  document.querySelectorAll(".product-card__btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".product-card");
      const product = card?.dataset.product;
      if (product && interestSelect) {
        const option = Array.from(interestSelect.options).find(
          (o) => o.value === product || o.textContent === product
        );
        if (option) interestSelect.value = option.value || option.textContent;
      }
      document.getElementById("consult")?.scrollIntoView({ behavior: "smooth" });
      document.getElementById("name")?.focus({ preventScroll: true });
    });
  });

  function setNote(message, type) {
    if (!note) return;
    note.hidden = false;
    note.textContent = message;
    note.classList.remove("form-note--ok", "form-note--err");
    note.classList.add(type === "ok" ? "form-note--ok" : "form-note--err");
  }

  function isValidPhone(value) {
    const digits = value.replace(/\D/g, "");
    return digits.length >= 10 && digits.length <= 11;
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const agree = form.agree.checked;

      if (!name) return setNote("이름을 입력해 주세요.", "err");
      if (!isValidPhone(phone))
        return setNote("연락처를 정확히 입력해 주세요.", "err");
      if (!agree)
        return setNote("개인정보 수집·이용에 동의해 주세요.", "err");

      setNote(
        "상담 신청이 접수되었습니다. 영업일 기준 24시간 이내에 연락드릴게요. 감사합니다!",
        "ok"
      );
      form.reset();
    });
  }

  const phoneInput = document.getElementById("phone");
  if (phoneInput) {
    phoneInput.addEventListener("input", (e) => {
      const digits = e.target.value.replace(/\D/g, "").slice(0, 11);
      let formatted = digits;
      if (digits.length > 3 && digits.length <= 7) {
        formatted = `${digits.slice(0, 3)}-${digits.slice(3)}`;
      } else if (digits.length > 7) {
        formatted = `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
      }
      e.target.value = formatted;
    });
  }
})();
