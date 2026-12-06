document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.NEFISTECH_CONFIG || {};
  const isSet = v => typeof v === "string" && v.trim() !== "" && !/_HERE$|^EMAIL_ADDRESS$|^PHONE_NUMBER$/.test(v.trim());
  const email = isSet(cfg.publicEmail) ? cfg.publicEmail.trim() : "EMAIL_ADDRESS";
  const phone = isSet(cfg.publicPhone) ? cfg.publicPhone.trim() : "PHONE_NUMBER";
  const emailLink = document.getElementById("email-link");
  const emailText = document.getElementById("email-text");
  const phoneLink = document.getElementById("phone-link");
  const phoneText = document.getElementById("phone-text");
  if (email && email !== "EMAIL_ADDRESS") {
    emailLink.href = "mailto:" + email;
    emailText.textContent = email;
  } else {
    emailLink.addEventListener("click", e => { e.preventDefault(); alert("E-posta adresi config.js dosyasına eklenmemiş."); });
  }
  if (phone && phone !== "PHONE_NUMBER") {
    phoneLink.href = "tel:" + phone.replace(/[^\d+]/g, "");
    phoneText.textContent = phone;
  } else {
    phoneLink.addEventListener("click", e => { e.preventDefault(); alert("Telefon numarası config.js dosyasına eklenmemiş."); });
  }
  document.getElementById("year").textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

  document.getElementById("contact-form").addEventListener("submit", e => {
    e.preventDefault();
    if (!email || email === "EMAIL_ADDRESS") {
      alert("Önce config.js dosyasına iletişim e-postasını ekleyin.");
      return;
    }
    const d = new FormData(e.currentTarget);
    const subject = encodeURIComponent("NefisTech web sitesi - " + d.get("service"));
    const body = encodeURIComponent(
      "Ad: " + d.get("name") + "\nİşletme: " + d.get("company") +
      "\nE-posta: " + d.get("email") + "\nHizmet: " + d.get("service") +
      "\n\nProje:\n" + d.get("message")
    );
    window.location.href = "mailto:" + email + "?subject=" + subject + "&body=" + body;
  });
});