/* =========================================================
   RICO TECH SERVICES — Shared Site Script
   ========================================================= */

const RICO_EMAIL = "ricotechservices16@gmail.com";
const RICO_PHONE_DISPLAY = "+91 82201 67530";
const RICO_PHONE_TEL = "+918220167530";
const RICO_WHATSAPP = "918220167530";

/* ---------------- Navbar markup ---------------- */
function navHTML(active){
  const links = [
    ["index.html","Home"],
    ["about.html","About"],
    ["products.html","Products"],
    ["services.html","Services"],
    ["amc.html","AMC Plans"],
    ["portfolio.html","Portfolio"],
    ["clients.html","Clients"],
    ["contact.html","Contact"],
  ];
  const items = links.map(([href,label])=>{
    const isActive = active===href ? "active" : "";
    return `<a href="${href}" class="${isActive}">${label}</a>`;
  }).join("");

  return `
  <div class="status-bar">
    <div class="container">
      <div class="status-track">
        <div class="status-item"><span class="status-dot"></span>150+ Businesses Supported</div>
        <div class="status-item"><span class="status-dot"></span>24/7 Remote Monitoring</div>
        <div class="status-item"><span class="status-dot"></span>99.9% AMC Uptime SLA</div>
      </div>
      <div class="status-loc">COIMBATORE, TAMIL NADU</div>
    </div>
  </div>
  <nav class="navbar">
    <div class="container">
      <a href="index.html" class="brand">
        <span class="brand-mark">RT</span>
        RICO TECH <span>SERVICES</span>
      </a>
      <div class="nav-links" id="navLinks">${items}
        <a href="tel:${RICO_PHONE_TEL}" style="display:none" class="mobile-only-call">Call Now</a>
      </div>
      <div class="nav-actions">
        <button class="icon-btn" id="themeToggle" aria-label="Toggle dark mode"><i class="fa-solid fa-moon"></i></button>
        <a href="contact.html" class="btn btn-gold btn-sm" style="display:none" id="navQuoteBtn">Get a Quote</a>
        <button class="nav-toggle" id="navToggle" aria-label="Menu"><i class="fa-solid fa-bars"></i></button>
      </div>
    </div>
  </nav>`;
}

function footerHTML(){
  const year = new Date().getFullYear();
  return `
  <div class="container">
    <div class="foot-grid">
      <div class="foot-brand">
        <a href="index.html" class="brand" style="color:#fff;">
          <span class="brand-mark">RT</span>
          RICO TECH <span>SERVICES</span>
        </a>
        <p>Coimbatore's dependable IT partner for clinics, schools, CA firms, retail and corporate offices — sales, support, security and infrastructure under one roof.</p>
        <div class="foot-social">
  <a href="https://wa.me/918220167530" aria-label="WhatsApp" target="_blank" rel="noopener">
    <i class="fa-brands fa-whatsapp"></i>
  </a>

  <a href="https://www.instagram.com/rico_tech_services_/" aria-label="Instagram" target="_blank" rel="noopener">
    <i class="fa-brands fa-instagram"></i>
  </a>

  <a href="https://www.linkedin.com/in/rico-tech-services/" aria-label="LinkedIn" target="_blank" rel="noopener">
    <i class="fa-brands fa-linkedin-in"></i>
  </a>

  <a href="https://www.facebook.com/profile.php?id=61578257421996" aria-label="Facebook" target="_blank" rel="noopener">
    <i class="fa-brands fa-facebook-f"></i>
  </a>
</div>
      </div>
      <div>
        <h4>Quick Links</h4>
        <ul>
          <li><a href="about.html">About Us</a></li>
          <li><a href="portfolio.html">Portfolio</a></li>
          <li><a href="clients.html">Clients</a></li>
          <li><a href="amc.html">AMC Plans</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      <div>
        <h4>Services</h4>
        <ul>
          <li><a href="services.html">Annual Maintenance</a></li>
          <li><a href="services.html">Networking &amp; Wi-Fi</a></li>
          <li><a href="services.html">Cybersecurity</a></li>
          <li><a href="services.html">CCTV Installation</a></li>
          <li><a href="services.html">Cloud Solutions</a></li>
        </ul>
      </div>
      <div>
        <h4>Contact</h4>
        <ul>
          <li><i class="fa-solid fa-location-dot text-gold" style="margin-right:8px;"></i>Coimbatore, Tamil Nadu</li>
          <li><i class="fa-solid fa-phone text-gold" style="margin-right:8px;"></i><a href="tel:${RICO_PHONE_TEL}">${RICO_PHONE_DISPLAY}</a></li>
          <li><i class="fa-solid fa-envelope text-gold" style="margin-right:8px;"></i><a href="mailto:${RICO_EMAIL}">${RICO_EMAIL}</a></li>
          <li><i class="fa-solid fa-clock text-gold" style="margin-right:8px;"></i>Mon–Sat, 9:30 AM – 7:30 PM</li>
        </ul>
      </div>
    </div>
    <div class="foot-bottom">
      <div>© ${year} Rico Tech Services. All rights reserved.</div>
      <div><a href="#">Privacy Policy</a> &nbsp;·&nbsp; <a href="#">Terms of Service</a></div>
    </div>
  </div>`;
}

function floatingHTML(){
  return `
  <div class="floating-actions">
    <button class="fab fab-top" id="backTop" aria-label="Back to top"><i class="fa-solid fa-arrow-up"></i></button>
    <a class="fab fab-call" href="tel:${RICO_PHONE_TEL}" aria-label="Call Now"><i class="fa-solid fa-phone"></i></a>
    <a class="fab fab-whatsapp" href="https://wa.me/${RICO_WHATSAPP}?text=Hi%20Rico%20Tech%2C%20I%27d%20like%20a%20quote." target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
  </div>`;
}

function quoteModalHTML(){
  return `
  <div class="modal-overlay" id="quoteModal">
    <div class="modal-box">
      <button class="modal-close" id="quoteClose" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
      <span class="eyebrow">Request a Quote</span>
      <h3>Tell us what you need</h3>
      <p class="sub">Share a few details and our team will get back within one business day.</p>
      <form id="quoteForm">
        <div class="form-row">
          <div class="field"><label>Full Name</label><input type="text" name="name" required></div>
          <div class="field"><label>Company / Clinic Name</label><input type="text" name="company"></div>
        </div>
        <div class="form-row">
          <div class="field"><label>Phone</label><input type="tel" name="phone" required></div>
          <div class="field"><label>Email</label><input type="email" name="email"></div>
        </div>
        <div class="form-row">
          <div class="field"><label>City</label><input type="text" name="city" value="Coimbatore"></div>
          <div class="field"><label>Product / Service</label><input type="text" name="product" id="quoteProductField"></div>
        </div>
        <div class="form-row">
          <div class="field"><label>Quantity</label><input type="number" name="quantity" min="1" value="1"></div>
          <div class="field"><label>Preferred Contact Time</label><input type="text" name="time" placeholder="e.g. After 5 PM"></div>
        </div>
        <div class="field"><label>Message</label><textarea name="message" placeholder="Tell us a bit more about your requirement..."></textarea></div>
        <button type="submit" class="btn btn-gold btn-block">Submit Request</button>
        <p class="form-note">Submitting sends your request to <strong>${RICO_EMAIL}</strong> via your email app, or contact us directly on WhatsApp.</p>
      </form>
    </div>
  </div>`;
}

/* ---------------- Inject shared chrome ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  const active = document.body.getAttribute("data-page") || "index.html";

  const navHost = document.getElementById("nav-placeholder");
  if(navHost) navHost.innerHTML = navHTML(active);

  const footHost = document.getElementById("footer-placeholder");
  if(footHost) footHost.innerHTML = footerHTML();

  document.body.insertAdjacentHTML("beforeend", floatingHTML());
  document.body.insertAdjacentHTML("beforeend", quoteModalHTML());

  initLoader();
  initTheme();
  initMobileNav();
  initBackTop();
  initQuoteModal();
  initForms();

  if(window.AOS){ AOS.init({ duration:700, once:true, offset:60, easing:"ease-out-cubic" }); }
  initSwipers();
});

function initLoader(){
  const loader = document.getElementById("site-loader");
  if(!loader) return;
  window.addEventListener("load", () => {
    setTimeout(() => loader.classList.add("hidden"), 400);
  });
  setTimeout(() => loader.classList.add("hidden"), 2200);
}

function initTheme(){
  const toggle = document.getElementById("themeToggle");
  const saved = localStorage.getItem("rico-theme");
  if(saved === "dark"){ document.documentElement.setAttribute("data-theme","dark"); setMoonIcon(true); }
  if(!toggle) return;
  toggle.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if(isDark){
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("rico-theme","light");
      setMoonIcon(false);
    } else {
      document.documentElement.setAttribute("data-theme","dark");
      localStorage.setItem("rico-theme","dark");
      setMoonIcon(true);
    }
  });
}
function setMoonIcon(isDark){
  const btn = document.getElementById("themeToggle");
  if(!btn) return;
  btn.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
}

function initMobileNav(){
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  if(!toggle || !links) return;
  toggle.addEventListener("click", () => links.classList.toggle("open"));
  links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));
}

function initBackTop(){
  const btn = document.getElementById("backTop");
  if(!btn) return;
  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 500);
  });
  btn.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));
}

function openQuoteModal(prefill){
  const modal = document.getElementById("quoteModal");
  if(!modal) return;
  if(prefill){
    const f = document.getElementById("quoteProductField");
    if(f) f.value = prefill;
  }
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeQuoteModal(){
  const modal = document.getElementById("quoteModal");
  if(!modal) return;
  modal.classList.remove("open");
  document.body.style.overflow = "";
}
function initQuoteModal(){
  document.body.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-quote]");
    if(trigger){
      e.preventDefault();
      openQuoteModal(trigger.getAttribute("data-quote") || "");
    }
  });
  const closeBtn = document.getElementById("quoteClose");
  const overlay = document.getElementById("quoteModal");
  if(closeBtn) closeBtn.addEventListener("click", closeQuoteModal);
  if(overlay) overlay.addEventListener("click", (e) => { if(e.target === overlay) closeQuoteModal(); });
  document.addEventListener("keydown", (e) => { if(e.key === "Escape") closeQuoteModal(); });
}

function initForms(){
  document.body.addEventListener("submit", (e) => {
    const form = e.target;
    if(form.id === "quoteForm" || form.id === "contactForm" || form.id === "amcForm"){
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const subject = encodeURIComponent(`Quote Request — ${data.product || data.subject || "General Enquiry"}`);
      const bodyLines = Object.entries(data).map(([k,v]) => `${k}: ${v}`).join("%0D%0A");
      window.location.href = `mailto:${RICO_EMAIL}?subject=${subject}&body=${bodyLines}`;
      const note = form.querySelector(".submit-status");
      if(note){
        note.textContent = "Your email app should now open with the request pre-filled. Prefer instant reply? Message us on WhatsApp instead.";
        note.style.display = "block";
      } else {
        alert("Your email app should open with the request pre-filled. Prefer instant reply? Message us on WhatsApp.");
      }
      form.reset();
      if(form.id === "quoteForm") setTimeout(closeQuoteModal, 900);
    }
  });
}

function initSwipers(){
  if(typeof Swiper === "undefined") return;
  if(document.querySelector(".testimonialSwiper")){
    new Swiper(".testimonialSwiper", {
      slidesPerView:1.05, spaceBetween:24, loop:true,
      autoplay:{ delay:4200, disableOnInteraction:false },
      pagination:{ el:".swiper-pagination", clickable:true },
      breakpoints:{ 720:{ slidesPerView:2, spaceBetween:28 }, 1080:{ slidesPerView:3, spaceBetween:30 } }
    });
  }
  if(document.querySelector(".portfolioSwiper")){
    new Swiper(".portfolioSwiper", {
      slidesPerView:1.1, spaceBetween:22, loop:true,
      autoplay:{ delay:3600, disableOnInteraction:false },
      pagination:{ el:".portfolio-pagination", clickable:true },
      breakpoints:{ 720:{ slidesPerView:2.2 }, 1080:{ slidesPerView:3.2 } }
    });
  }
}
