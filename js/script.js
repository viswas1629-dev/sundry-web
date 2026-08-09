/* =========================================================
   SUN Dry Wash LAUNDRY
   Edit only the CONFIG object for client details.
   ========================================================= */

const CONFIG = {
  businessName: "Sun Dry Wash Laundry",

  // Use digits only with country code. Example: 919876543210
  whatsappNumber: "919876543210",
  phoneNumber: "+91 98765 43210",

  address: "[BUSINESS ADDRESS], [LOCATION]",
  location: "[LOCATION]",
  businessHours: "Mon – Sat · 8:00 AM – 8:00 PM",

  // Replace this with the client's real Google Maps embed URL.
  mapEmbedUrl: "https://www.google.com/maps?q=Tenkasi%2C%20Tamil%20Nadu&output=embed",

  // Used by the Get Directions button.
  directionsQuery: "Tenkasi, Tamil Nadu"
};

/* ---------- Helpers ---------- */

function openWhatsApp(message) {
  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encoded}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function openDirections() {
  const query = encodeURIComponent(CONFIG.directionsQuery);
  window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, "_blank", "noopener,noreferrer");
}

/* ---------- Client details ---------- */

document.title = `${CONFIG.businessName} | Fresh Clothes. Less Hassle.`;

const phoneLink = document.getElementById("phoneLink");
const phoneText = document.getElementById("phoneText");
const whatsappText = document.getElementById("whatsappText");
const addressText = document.getElementById("addressText");
const hoursText = document.getElementById("hoursText");
const footerAddress = document.getElementById("footerAddress");
const footerHours = document.getElementById("footerHours");
const footerPhone = document.getElementById("footerPhone");
const mapFrame = document.getElementById("mapFrame");
const mapBusinessName = document.getElementById("mapBusinessName");
const mapLocation = document.getElementById("mapLocation");
const directionsLink = document.getElementById("directionsLink");
const mobileCall = document.getElementById("mobileCall");
const mobileDirections = document.getElementById("mobileDirections");

phoneText.textContent = CONFIG.phoneNumber;
whatsappText.textContent = CONFIG.phoneNumber;
addressText.textContent = CONFIG.address;
hoursText.textContent = CONFIG.businessHours;
footerAddress.textContent = CONFIG.address;
footerHours.textContent = CONFIG.businessHours;
footerPhone.textContent = CONFIG.phoneNumber;
footerPhone.href = `tel:${CONFIG.phoneNumber.replace(/\s+/g, "")}`;
phoneLink.href = `tel:${CONFIG.phoneNumber.replace(/\s+/g, "")}`;
mapBusinessName.textContent = CONFIG.businessName;
mapLocation.textContent = CONFIG.location;
mapFrame.src = CONFIG.mapEmbedUrl;

const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.directionsQuery)}`;
directionsLink.href = directionsUrl;
mobileDirections.href = directionsUrl;
mobileCall.href = `tel:${CONFIG.phoneNumber.replace(/\s+/g, "")}`;

/* ---------- WhatsApp buttons ---------- */

document.querySelectorAll(".js-whatsapp").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const message = link.dataset.message || "Hi, I would like to know more about your laundry services.";
    openWhatsApp(message);
  });
});

document.querySelectorAll(".js-service-whatsapp").forEach((button) => {
  button.addEventListener("click", () => {
    const service = button.dataset.service || "your laundry service";
    openWhatsApp(`Hi, I am interested in your ${service} service. Could you please share the details and pricing?`);
  });
});

/* ---------- Mobile navigation ---------- */

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navAnchors = document.querySelectorAll(".nav-links a");

function closeMenu() {
  navLinks.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("menu-open", isOpen);
});

navAnchors.forEach((anchor) => {
  anchor.addEventListener("click", closeMenu);
});

/* ---------- Sticky header ---------- */

const header = document.querySelector(".site-header");

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 30);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

/* ---------- Scroll reveal ---------- */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

/* ---------- Footer year ---------- */

document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Escape key closes menu ---------- */

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});
