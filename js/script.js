// DOMINEX interactions (shared by all pages)
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
menuButton?.addEventListener("click", () => {
  const isOpen = navigation?.classList.toggle("open") ?? false;
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
navigation?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  navigation.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "Open navigation");
}));

// Monthly/yearly price switch (only present on Pricing and Get Started pages).
const billingToggle = document.querySelector("#billing-toggle");
if (billingToggle) {
  billingToggle.addEventListener("click", () => {
    const yearly = billingToggle.getAttribute("aria-checked") !== "true";
    billingToggle.setAttribute("aria-checked", String(yearly));
    billingToggle.setAttribute("aria-label", yearly ? "Switch to monthly billing" : "Switch to yearly billing");
    document.querySelectorAll(".price strong").forEach((price) => { price.textContent = yearly ? price.dataset.year : price.dataset.month; });
    document.querySelectorAll(".billing-note").forEach((note) => { note.textContent = yearly ? "Per month, billed yearly" : "Billed monthly"; });
  });
}

// Contact form: validates, then opens the visitor's email application.
const contactForm = document.querySelector("#contact-form");
const formNote = document.querySelector("#form-note");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  const data = new FormData(contactForm);
  const subject = encodeURIComponent(`Dominex enquiry: ${data.get("topic")}`);
  const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\nTopic: ${data.get("topic")}\n\nMessage:\n${data.get("message")}`);
  if (formNote) formNote.textContent = "Your email app should open with the message ready to send.";
  window.location.href = `mailto:support@dominex.example?subject=${subject}&body=${body}`;
});

// Newsletter is a front-end demo; it does not store or send subscriber data.
const newsletterForm = document.querySelector("#newsletter-form");
const newsletterNote = document.querySelector("#newsletter-note");
newsletterForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const emailInput = document.querySelector("#newsletter-email");
  if (!emailInput?.reportValidity()) return;
  if (newsletterNote) newsletterNote.textContent = "Thanks! This is a demo form—connect an email marketing service to collect sign-ups.";
  newsletterForm.reset();
});
const yearElement = document.querySelector("#year");
if (yearElement) yearElement.textContent = new Date().getFullYear();
