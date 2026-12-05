/**
 * ============================================================================
 * චාමින්ද රියදුරු පාසල (Chaminda Driving School) - Interactive Logic
 * Handles:
 *  - Trilingual switching (Sinhala default, English, Tamil)
 *  - Dynamic rendering of the 7 Training Packages from packages.js
 *  - Navigation drawer & active scroll spy
 *  - Official Google Form registration links
 *  - Document Submission form validation + secure storage check
 *  - Contact actions (Call / WhatsApp) & Contact Enquiry form
 * ============================================================================
 */

(function () {
  "use strict";

  const STORAGE_KEY = "chaminda_driving_lang";
  let currentLang = "si";

  const config = window.SCHOOL_CONFIG || {};
  const packagesList = Array.isArray(window.TRAINING_PACKAGES)
    ? window.TRAINING_PACKAGES
    : [];
  const translations = window.TRANSLATIONS || {};

  // Helper: nested translation lookup e.g. "services.items.0.title"
  function getTranslation(lang, path) {
    const dict = translations[lang] || translations.si;
    if (!dict) return "";
    return path.split(".").reduce((acc, part) => {
      if (acc && Object.prototype.hasOwnProperty.call(acc, part)) {
        return acc[part];
      }
      return undefined;
    }, dict);
  }

  function t(path) {
    const val = getTranslation(currentLang, path);
    if (val !== undefined) return val;
    const fallback = getTranslation("si", path);
    return fallback !== undefined ? fallback : "";
  }

  // ==========================================================================
  // Language Management
  // ==========================================================================

  function applyLanguage(lang) {
    if (!translations[lang]) lang = "si";
    currentLang = lang;
    document.documentElement.lang = lang;

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage errors in restricted environments
    }

    // Update page title
    const title = t("pageTitle");
    if (title) document.title = title;

    // Update language toggle buttons
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    // Update text content for data-i18n elements
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const text = t(key);
      if (typeof text === "string") {
        el.textContent = text;
      }
    });

    // Update placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const text = t(key);
      if (typeof text === "string") {
        el.setAttribute("placeholder", text);
      }
    });

    // Update image alt text
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      const text = t(key);
      if (typeof text === "string") {
        el.setAttribute("alt", text);
      }
    });

    // Update dynamic sections
    renderPackages();
    populateSelects();
    renderDocChecklist();
    updateContactInfoDisplay();
    updateBackendNotices();
    clearAllFormStatuses();
  }

  // ==========================================================================
  // Dynamic Packages Rendering (Exactly 7 from packages.js)
  // ==========================================================================

  function renderPackages() {
    const container = document.getElementById("packagesGrid");
    if (!container) return;

    container.innerHTML = "";

    packagesList.forEach((pkg) => {
      const card = document.createElement("article");
      card.className = "package-card reveal is-visible";
      if (pkg.featured) card.classList.add("is-featured");

      const badgeText = (pkg.badge && (pkg.badge[currentLang] || pkg.badge.si)) || "";
      const catText = (pkg.category && (pkg.category[currentLang] || pkg.category.si)) || "";
      const nameText = (pkg.name && (pkg.name[currentLang] || pkg.name.si)) || "";
      const descText =
        (pkg.description && (pkg.description[currentLang] || pkg.description.si)) || "";
      const pricesArr = Array.isArray(pkg.prices) ? pkg.prices : [];
      const servicesArr = (pkg.services && (pkg.services[currentLang] || pkg.services.si)) || [];

      const topDiv = document.createElement("div");
      topDiv.className = "package-top";

      const badgeSpan = document.createElement("span");
      badgeSpan.className = "package-badge";
      badgeSpan.textContent = badgeText;
      topDiv.appendChild(badgeSpan);

      const catDiv = document.createElement("div");
      catDiv.className = "package-category";
      catDiv.textContent = catText;

      const titleH3 = document.createElement("h3");
      titleH3.className = "package-name";
      titleH3.textContent = nameText;

      const priceDiv = document.createElement("div");
      priceDiv.className = "package-price-list";
      if (pricesArr.length > 0) {
        pricesArr.forEach((tier) => {
          const row = document.createElement("div");
          row.className = "package-price-row";

          const labelSpan = document.createElement("span");
          labelSpan.className = "package-price-label";
          labelSpan.textContent =
            (tier.label && (tier.label[currentLang] || tier.label.si)) || "";

          const amountSpan = document.createElement("strong");
          amountSpan.className = "package-price-amount";
          amountSpan.textContent = tier.amount || "";

          row.appendChild(labelSpan);
          row.appendChild(amountSpan);
          priceDiv.appendChild(row);
        });
      }

      const descP = document.createElement("p");
      descP.className = "package-description";
      descP.textContent = descText;

      const listUl = document.createElement("ul");
      listUl.className = "package-services";
      servicesArr.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        listUl.appendChild(li);
      });

      const btn = document.createElement("a");
      btn.href = config.registrationFormUrl || "https://forms.gle/E9Xwk6su23GhfZMj8";
      btn.target = "_blank";
      btn.rel = "noopener noreferrer";
      btn.className = pkg.featured
        ? "btn btn-gold package-btn"
        : "btn btn-primary package-btn";
      btn.textContent = t("packages.enquireBtn");

      card.appendChild(topDiv);
      card.appendChild(catDiv);
      card.appendChild(titleH3);
      card.appendChild(priceDiv);
      if (descText) card.appendChild(descP);
      card.appendChild(listUl);
      card.appendChild(btn);

      container.appendChild(card);
    });
  }

  // ==========================================================================
  // Dynamic Selects & Checklist
  // ==========================================================================

  function populateSelects() {
    // Document Types
    const docSelect = document.getElementById("docType");
    if (docSelect) {
      const prevDoc = docSelect.value;
      const docOptions = t("documents.docTypes") || [];
      docSelect.innerHTML = "";
      docOptions.forEach((opt) => {
        const el = document.createElement("option");
        el.value = opt.value;
        el.textContent = opt.label;
        docSelect.appendChild(el);
      });
      if (prevDoc) docSelect.value = prevDoc;
    }
  }

  function renderDocChecklist() {
    const list = document.getElementById("docChecklist");
    if (!list) return;
    const items = t("documents.checklistItems") || [];
    list.innerHTML = "";
    items.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      list.appendChild(li);
    });
  }

  // ==========================================================================
  // Contact Configuration & Notices
  // ==========================================================================

  function updateContactInfoDisplay() {
    const locEl = document.getElementById("contactLocationText");
    const footerLocEl = document.getElementById("footerLocation");
    const locText =
      (config.location && (config.location[currentLang] || config.location.si)) ||
      "Polonnaruwa, Sri Lanka";
    if (locEl) locEl.textContent = locText;
    if (footerLocEl) footerLocEl.textContent = locText;

    const phoneEl = document.getElementById("contactPhoneText");
    const callBtn = document.getElementById("callNowBtn");
    const waBtn = document.getElementById("whatsappBtn");
    const hasPhone = Boolean(config.phone && config.phone.trim());
    const hasWa = Boolean(config.whatsappNumber && config.whatsappNumber.trim());

    if (phoneEl) {
      phoneEl.textContent = hasPhone ? config.phone.trim() : t("contact.phonePlaceholder");
    }

    if (callBtn) {
      if (hasPhone) {
        callBtn.href = `tel:${config.phone.trim().replace(/\s+/g, "")}`;
      } else {
        callBtn.href = "#contact";
      }
    }

    if (waBtn) {
      if (hasWa) {
        const cleanWa = config.whatsappNumber.trim().replace(/[^0-9]/g, "");
        waBtn.href = `https://wa.me/${cleanWa}`;
        waBtn.target = "_blank";
        waBtn.rel = "noopener noreferrer";
      } else {
        waBtn.href = "#contact";
        waBtn.removeAttribute("target");
      }
    }
  }

  function updateBackendNotices() {
    const endpoints = config.formEndpoints || {};
    const docNotice = document.getElementById("docSecurityNotice");
    if (docNotice) {
      docNotice.classList.toggle("hidden", Boolean(endpoints.documentSubmission));
    }
  }

  // ==========================================================================
  // Validation Helpers
  // ==========================================================================

  function isValidSriLankanNic(nic) {
    const cleaned = nic.trim().toUpperCase();
    // Old format: 9 digits + V or X | New format: 12 digits
    return /^([0-9]{9}[VX]|[0-9]{12})$/.test(cleaned);
  }

  function isValidPhone(phone) {
    const digits = phone.replace(/[\s\-()+]/g, "");
    return /^[0-9]{9,15}$/.test(digits);
  }

  function setFieldError(inputId, message) {
    const input = document.getElementById(inputId);
    const errEl = document.getElementById(`err-${inputId}`);
    if (input) input.classList.toggle("is-invalid", Boolean(message));
    if (errEl) errEl.textContent = message || "";
  }

  function setFormStatus(statusId, type, message) {
    const el = document.getElementById(statusId);
    if (!el) return;
    el.className = "form-status";
    if (message) {
      el.classList.add(`status-${type}`);
      el.textContent = message;
    } else {
      el.textContent = "";
    }
  }

  function clearAllFormStatuses() {
    ["docFormStatus", "contactFormStatus"].forEach((id) => {
      setFormStatus(id, "info", "");
    });
    document.querySelectorAll(".field-error").forEach((el) => {
      el.textContent = "";
    });
    document.querySelectorAll(".is-invalid").forEach((el) => {
      el.classList.remove("is-invalid");
    });
  }

  // ==========================================================================
  // Form 1: Document Submission
  // ==========================================================================

  function setupDocumentForm() {
    const form = document.getElementById("documentForm");
    const fileInput = document.getElementById("docFile");
    if (!form || !fileInput) return;

    const ALLOWED_TYPES = ["application/pdf", "image/jpeg", "image/png"];
    const ALLOWED_EXTS = [".pdf", ".jpg", ".jpeg", ".png"];
    const MAX_BYTES = 5 * 1024 * 1024;

    function validateFile(file) {
      if (!file) return t("register.validation.required");
      const lowerName = file.name.toLowerCase();
      const hasValidExt = ALLOWED_EXTS.some((ext) => lowerName.endsWith(ext));
      const hasValidMime = !file.type || ALLOWED_TYPES.includes(file.type);
      if (!hasValidExt || !hasValidMime) {
        return t("documents.messages.invalidFileType");
      }
      if (file.size > MAX_BYTES) {
        return t("documents.messages.fileTooLarge");
      }
      return "";
    }

    fileInput.addEventListener("change", () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) {
        setFieldError("docFile", "");
        return;
      }
      setFieldError("docFile", validateFile(file));
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      let valid = true;

      const name = document.getElementById("docStudentName").value.trim();
      const nic = document.getElementById("docNic").value.trim();
      const phone = document.getElementById("docPhone").value.trim();
      const docType = document.getElementById("docType").value;
      const file = fileInput.files && fileInput.files[0];

      if (!name) {
        setFieldError("docStudentName", t("register.validation.required"));
        valid = false;
      } else {
        setFieldError("docStudentName", "");
      }

      if (!nic) {
        setFieldError("docNic", t("register.validation.required"));
        valid = false;
      } else if (!isValidSriLankanNic(nic)) {
        setFieldError("docNic", t("register.validation.nicInvalid"));
        valid = false;
      } else {
        setFieldError("docNic", "");
      }

      if (!phone) {
        setFieldError("docPhone", t("register.validation.required"));
        valid = false;
      } else if (!isValidPhone(phone)) {
        setFieldError("docPhone", t("register.validation.phoneInvalid"));
        valid = false;
      } else {
        setFieldError("docPhone", "");
      }

      if (!docType) {
        setFieldError("docType", t("register.validation.required"));
        valid = false;
      } else {
        setFieldError("docType", "");
      }

      const fileErr = validateFile(file);
      setFieldError("docFile", fileErr);
      if (fileErr) valid = false;

      if (!valid) return;

      const endpoint = config.formEndpoints && config.formEndpoints.documentSubmission;
      if (!endpoint) {
        // Honest safeguard: clearly explain document submission is not yet active
        setFormStatus("docFormStatus", "warning", t("documents.messages.notActive"));
        return;
      }

      const formData = new FormData();
      formData.append("studentName", name);
      formData.append("nic", nic.toUpperCase());
      formData.append("phone", phone);
      formData.append("docType", docType);
      formData.append("documentFile", file);
      formData.append("notes", document.getElementById("docNotes").value.trim());

      try {
        const res = await fetch(endpoint, {
          method: "POST",
          body: formData
        });
        if (res.ok) {
          setFormStatus("docFormStatus", "success", t("documents.messages.success"));
          form.reset();
        } else {
          setFormStatus("docFormStatus", "error", t("documents.messages.error"));
        }
      } catch (_) {
        setFormStatus("docFormStatus", "error", t("documents.messages.error"));
      }
    });
  }

  // ==========================================================================
  // Form 3: Contact Enquiry & Phone/WhatsApp Actions
  // ==========================================================================

  function setupContactSection() {
    const callBtn = document.getElementById("callNowBtn");
    const waBtn = document.getElementById("whatsappBtn");
    const noticeBox = document.getElementById("phoneNoticeBox");

    if (callBtn) {
      callBtn.addEventListener("click", (e) => {
        if (!config.phone || !config.phone.trim()) {
          e.preventDefault();
          if (noticeBox) {
            noticeBox.className = "form-status status-info";
            noticeBox.textContent = t("contact.phoneNotSetAlert");
          }
        }
      });
    }

    if (waBtn) {
      waBtn.addEventListener("click", (e) => {
        if (!config.whatsappNumber || !config.whatsappNumber.trim()) {
          e.preventDefault();
          if (noticeBox) {
            noticeBox.className = "form-status status-info";
            noticeBox.textContent = t("contact.phoneNotSetAlert");
          }
        }
      });
    }

    const form = document.getElementById("contactForm");
    const waFallbackBtn = document.getElementById("contactWhatsappFallbackBtn");
    if (!form) return;

    function validateContact() {
      let valid = true;
      const name = document.getElementById("contactName").value.trim();
      const phone = document.getElementById("contactPhoneInput").value.trim();
      const message = document.getElementById("contactMessage").value.trim();

      if (!name) {
        setFieldError("contactName", t("register.validation.required"));
        valid = false;
      } else {
        setFieldError("contactName", "");
      }

      if (!phone) {
        setFieldError("contactPhoneInput", t("register.validation.required"));
        valid = false;
      } else if (!isValidPhone(phone)) {
        setFieldError("contactPhoneInput", t("register.validation.phoneInvalid"));
        valid = false;
      } else {
        setFieldError("contactPhoneInput", "");
      }

      if (!message) {
        setFieldError("contactMessage", t("register.validation.required"));
        valid = false;
      } else {
        setFieldError("contactMessage", "");
      }

      return valid;
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (waFallbackBtn) waFallbackBtn.classList.add("hidden");
      if (!validateContact()) return;

      const payload = {
        name: document.getElementById("contactName").value.trim(),
        phone: document.getElementById("contactPhoneInput").value.trim(),
        message: document.getElementById("contactMessage").value.trim()
      };

      const endpoint = config.formEndpoints && config.formEndpoints.contactEnquiry;
      if (!endpoint) {
        setFormStatus("contactFormStatus", "warning", t("contact.formNoBackend"));
        if (waFallbackBtn) waFallbackBtn.classList.remove("hidden");
        return;
      }

      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          setFormStatus("contactFormStatus", "success", t("contact.formSuccess"));
          form.reset();
        } else {
          setFormStatus("contactFormStatus", "error", t("register.messages.error"));
          if (waFallbackBtn) waFallbackBtn.classList.remove("hidden");
        }
      } catch (_) {
        setFormStatus("contactFormStatus", "error", t("register.messages.error"));
        if (waFallbackBtn) waFallbackBtn.classList.remove("hidden");
      }
    });

    if (waFallbackBtn) {
      waFallbackBtn.addEventListener("click", () => {
        if (!validateContact()) return;
        const name = document.getElementById("contactName").value.trim();
        const phone = document.getElementById("contactPhoneInput").value.trim();
        const message = document.getElementById("contactMessage").value.trim();
        const cleanWa = (config.whatsappNumber || "94768964147").replace(/[^0-9]/g, "");

        const text = encodeURIComponent(
          `Chaminda Driving School Enquiry\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`
        );
        window.open(`https://wa.me/${cleanWa}?text=${text}`, "_blank", "noopener,noreferrer");
      });
    }
  }

  // ==========================================================================
  // Navigation, Pre-select Links, Scroll Reveal
  // ==========================================================================

  function setupNavigation() {
    const header = document.getElementById("siteHeader");
    const navToggle = document.getElementById("navToggle");
    const mainNav = document.getElementById("mainNav");
    const navLinks = document.querySelectorAll(".nav-link");

    if (navToggle && mainNav) {
      navToggle.addEventListener("click", () => {
        const expanded = navToggle.getAttribute("aria-expanded") === "true";
        navToggle.setAttribute("aria-expanded", String(!expanded));
        mainNav.classList.toggle("open", !expanded);
      });

      navLinks.forEach((link) => {
        link.addEventListener("click", () => {
          navToggle.setAttribute("aria-expanded", "false");
          mainNav.classList.remove("open");
        });
      });
    }

    // Header shadow on scroll + active nav link highlight
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    function onScroll() {
      if (header) {
        header.classList.toggle("scrolled", window.scrollY > 20);
      }

      const scrollPos = window.scrollY + 120;
      let currentId = "home";
      sections.forEach((sec) => {
        if (scrollPos >= sec.offsetTop) {
          currentId = sec.id;
        }
      });

      navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        if (href && href.startsWith("#")) {
          link.classList.toggle("active", href === `#${currentId}`);
        }
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function setupRevealAnimations() {
    const items = Array.from(document.querySelectorAll(".reveal"));
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealAboveAndInViewport = () => {
      const cutoff = window.innerHeight + 80;
      items.forEach((el) => {
        if (!el.classList.contains("is-visible")) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= cutoff) {
            el.classList.add("is-visible");
          }
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 80px 0px" }
    );

    items.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", revealAboveAndInViewport, { passive: true });
    revealAboveAndInViewport();
  }

  // ==========================================================================
  // Initialization
  // ==========================================================================

  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // Language switcher events
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        applyLanguage(lang);
      });
    });

    // Restore saved language or default to Sinhala ("si")
    let initialLang = "si";
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && translations[saved]) {
        initialLang = saved;
      }
    } catch (_) {
      initialLang = "si";
    }

    setupNavigation();
    setupDocumentForm();
    setupContactSection();
    applyLanguage(initialLang);
    setupRevealAnimations();
  });
})();
