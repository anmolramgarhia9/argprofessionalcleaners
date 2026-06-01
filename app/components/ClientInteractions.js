"use client";
import { useEffect } from "react";

export default function ClientInteractions() {
  useEffect(() => {
    /* ─ 1. Scroll Progress ─ */
    const progressLine = document.getElementById("progressLine");
    const header = document.getElementById("siteHeader");

    function onScroll() {
      const winScroll = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (winScroll / docHeight) * 100 : 0;
      if (progressLine) progressLine.style.width = pct + "%";
      if (header) header.classList.toggle("scrolled", winScroll > 60);
    }
    window.addEventListener("scroll", onScroll, { passive: true });

    /* ─ 2. Mobile Nav ─ */
    const burger = document.getElementById("burgerBtn");
    const mainNav = document.getElementById("mainNav");
    function onBurgerClick() {
      burger.classList.toggle("open");
      mainNav.classList.toggle("open");
    }
    function onNavLinkClick() {
      burger.classList.remove("open");
      mainNav.classList.remove("open");
    }
    if (burger && mainNav) {
      burger.addEventListener("click", onBurgerClick);
      mainNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", onNavLinkClick));
    }

    /* ─ 3. Counter Animation ─ */
    function animateCounter(el) {
      const target = parseFloat(el.getAttribute("data-target"));
      const suffix = el.getAttribute("data-suffix") || "";
      const isDecimal = el.getAttribute("data-decimal") === "true";
      const dur = 2200;
      const startTime = performance.now();
      function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / dur, 1);
        const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const val = ease * target;
        el.textContent = (isDecimal ? val.toFixed(1) : Math.floor(val)) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }

    const statBigs = document.querySelectorAll(".stat-big");
    const heroStatNum = document.querySelector(".hero-stat-box .stat-num");

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    statBigs.forEach((el) => counterObserver.observe(el));

    let heroObserver;
    if (heroStatNum) {
      heroObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const target = 1200;
              const dur = 2000;
              const startTime = performance.now();
              function tick(now) {
                const progress = Math.min((now - startTime) / dur, 1);
                const ease = 1 - Math.pow(2, -10 * progress);
                heroStatNum.textContent = Math.floor(ease * target) + "+";
                if (progress < 1) requestAnimationFrame(tick);
              }
              requestAnimationFrame(tick);
              heroObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.3 }
      );
      heroObserver.observe(heroStatNum);
    }

    /* ─ 4. Reveal on Scroll ─ */
    const revealEls = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    /* ─ 5. Process Steps Reveal ─ */
    const processSteps = document.querySelectorAll(".process-step");
    const processObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            processObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    processSteps.forEach((el) => processObserver.observe(el));

    /* ─ 6. Why ARG — sticky image panel switching ─ */
    const whyBlocks = document.querySelectorAll(".why-block");
    const whyPanels = document.querySelectorAll(".why-panel");

    function setActiveBlock(idx) {
      whyBlocks.forEach((b, i) => b.classList.toggle("active", i === idx));
      whyPanels.forEach((p, i) => p.classList.toggle("active", i === idx));
    }
    setActiveBlock(0);

    const blockClickHandlers = [];
    whyBlocks.forEach((block, idx) => {
      const handler = () => setActiveBlock(idx);
      block.addEventListener("click", handler);
      blockClickHandlers.push({ block, handler });
    });

    function onWhyScroll() {
      const mid = window.innerHeight / 2;
      let bestIdx = 0;
      whyBlocks.forEach((block, idx) => {
        const rect = block.getBoundingClientRect();
        if (rect.top < mid) bestIdx = idx;
      });
      setActiveBlock(bestIdx);
    }
    if (whyBlocks.length > 0) {
      window.addEventListener("scroll", onWhyScroll, { passive: true });
    }

    /* ─ 7. Gallery ─ */
    const photoPack = [
      { src: "/images/20251124_184103.jpg.jpeg", category: "Kitchen Detail", caption: "Pristine Oven Interior Deep Clean" },
      { src: "/images/20251124_184107.jpg.jpeg", category: "Kitchen Detail", caption: "Polished Oven Door Seal & Glass" },
      { src: "/images/20251126_132735.jpg.jpeg", category: "Flooring", caption: "High-Gloss Polished Timber Floorboards" },
      { src: "/images/20251126_140226.jpg.jpeg", category: "Bathroom", caption: "Limescale-Free Glass Shower Partition" },
      { src: "/images/20251124_170136.jpg.jpeg", category: "Bathroom", caption: "Disinfected Ceramic Toilet Bowl" },
      { src: "/images/20251124_163541.jpg.jpeg", category: "Bathroom Detail", caption: "Chrome Plumbing Faucet & Sink Shine" },
      { src: "/images/20251124_184424.jpg.jpeg", category: "Kitchen Detail", caption: "Degreased Range Hood Filters" },
      { src: "/images/20251124_184428.jpg.jpeg", category: "Kitchen Detail", caption: "Polished Cooktop Grates & Burners" },
      { src: "/images/20251124_193856.jpg.jpeg", category: "Cabinets", caption: "Pristine Cabinet Drawers" },
      { src: "/images/20251124_194727.jpg.jpeg", category: "Kitchen Detail", caption: "Sleek Sink Tap & Drain" },
      { src: "/images/20251124_203010.jpg.jpeg", category: "Bathroom Detail", caption: "Polished Sink Chrome Faucet" },
      { src: "/images/20251125_134602.jpg.jpeg", category: "Cabinets", caption: "Pristine Shelf Liners & Cabinetry" },
      { src: "/images/20251125_135933.jpg.jpeg", category: "Cabinets", caption: "White Glossy Cabinet Interior" },
      { src: "/images/20251126_140457.jpg.jpeg", category: "Flooring", caption: "Bathroom Floor Tiles & Grout" },
      { src: "/images/20251126_140906.jpg.jpeg", category: "Flooring", caption: "Tile Baseboards & Skirting Edges" },
      { src: "/images/20251126_150642.jpg.jpeg", category: "Bathroom", caption: "Chrome Drainage Grate & Tiles" },
      { src: "/images/20251126_161732.jpg.jpeg", category: "Bathroom", caption: "Sparkling Vanity Sink Basin" },
      { src: "/images/20251127_162125.jpg.jpeg", category: "Kitchen Detail", caption: "Polished Stainless Steel Dual Sink" },
      { src: "/images/20251127_162131.jpg.jpeg", category: "Bathroom Detail", caption: "Chrome Bath Tap Reflection" },
      { src: "/images/20251127_162151.jpg.jpeg", category: "Bathroom", caption: "Deep Cleansed Tiled Wall & Grout" },
      { src: "/images/20260509_122805.jpg.jpeg", category: "Laundry", caption: "Dryer Lint Vent & Polished Fittings" },
      { src: "/images/IMG-20251126-WA0012.jpeg", category: "Bathroom", caption: "Toilet Rim & Wall Mount Inspection" },
      { src: "/images/IMG-20251127-WA0012.jpeg", category: "Kitchen Detail", caption: "Degreased Fan Housing & Stainless Steel" },
      { src: "/images/IMG-20251127-WA0034.jpeg", category: "Living Spaces", caption: "Window Tracks & Frame Dusting" },
    ];

    function buildGalleryItem(photo, idx) {
      const div = document.createElement("div");
      div.className = "gallery-item";
      div.innerHTML = `
        <img src="${photo.src}" alt="${photo.caption}" loading="lazy">
        <div class="gallery-item-overlay"></div>
        <div class="gallery-item-info">
          <span>${photo.category}</span>
          <p>${photo.caption}</p>
        </div>
      `;
      div.addEventListener("click", () => openLightbox(idx));
      return div;
    }

    const track1 = document.getElementById("galleryTrack1");
    const track2 = document.getElementById("galleryTrack2");

    if (track1 && track2) {
      track1.innerHTML = "";
      track2.innerHTML = "";
      const row1 = photoPack.slice(0, 12);
      const row2 = photoPack.slice(12);
      [...row1, ...row1].forEach((p, i) => track1.appendChild(buildGalleryItem(p, i % 12)));
      [...row2, ...row2].forEach((p, i) => track2.appendChild(buildGalleryItem(p, (i % 12) + 12)));
    }

    /* ─ 8. Lightbox ─ */
    const lightbox = document.getElementById("lightbox");
    const lbImg = document.getElementById("lbImg");
    const lbTitle = document.getElementById("lbTitle");
    const lbCat = document.getElementById("lbCat");
    const lbClose = document.getElementById("lbClose");
    const lbPrev = document.getElementById("lbPrev");
    const lbNext = document.getElementById("lbNext");
    let currentIdx = 0;

    function openLightbox(idx) {
      currentIdx = idx;
      updateLightbox();
      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
    }
    function closeLightbox() {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
    }
    function updateLightbox() {
      const photo = photoPack[currentIdx];
      if (lbImg) {
        lbImg.style.opacity = "0";
        setTimeout(() => {
          lbImg.src = photo.src;
          lbImg.style.opacity = "1";
        }, 150);
      }
      if (lbTitle) lbTitle.textContent = photo.caption;
      if (lbCat) lbCat.textContent = photo.category;
    }

    if (lbImg) lbImg.style.transition = "opacity .25s ease";
    const closeLbHandler = () => closeLightbox();
    const lbBgHandler = (e) => { if (e.target === lightbox) closeLightbox(); };
    if (lbClose) lbClose.addEventListener("click", closeLbHandler);
    if (lightbox) lightbox.addEventListener("click", lbBgHandler);

    const prevHandler = () => { currentIdx = (currentIdx - 1 + photoPack.length) % photoPack.length; updateLightbox(); };
    const nextHandler = () => { currentIdx = (currentIdx + 1) % photoPack.length; updateLightbox(); };
    if (lbPrev) lbPrev.addEventListener("click", prevHandler);
    if (lbNext) lbNext.addEventListener("click", nextHandler);

    function onKeydown(e) {
      if (!lightbox?.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") { currentIdx = (currentIdx - 1 + photoPack.length) % photoPack.length; updateLightbox(); }
      if (e.key === "ArrowRight") { currentIdx = (currentIdx + 1) % photoPack.length; updateLightbox(); }
    }
    window.addEventListener("keydown", onKeydown);

    /* ─ 9. Pricing Calculator ─ */
    const bedSlider = document.getElementById("bedSlider");
    const bathSlider = document.getElementById("bathSlider");
    const bedVal = document.getElementById("bedVal");
    const bathVal = document.getElementById("bathVal");
    const calcPrice = document.getElementById("calcPrice");
    const calcUnit = document.getElementById("calcUnit");
    const calcLabel = document.getElementById("calcLabel");
    const tabFlat = document.getElementById("tabFlat");
    const tabHourly = document.getElementById("tabHourly");
    let mode = "flat";
    let priceRaf = null;

    function animatePrice(target) {
      if (!calcPrice) return;
      const from = parseInt(calcPrice.textContent) || 0;
      const dur = 400;
      const start = performance.now();
      if (priceRaf) cancelAnimationFrame(priceRaf);
      function tick(now) {
        const p = Math.min((now - start) / dur, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        calcPrice.textContent = Math.round(from + (target - from) * ease);
        if (p < 1) priceRaf = requestAnimationFrame(tick);
      }
      priceRaf = requestAnimationFrame(tick);
    }

    function updateCalc() {
      if (!bedSlider || !bathSlider) return;
      const beds = parseInt(bedSlider.value);
      const baths = parseInt(bathSlider.value);
      if (bedVal) bedVal.textContent = beds + (beds === 5 ? "+ Beds" : " Bed" + (beds > 1 ? "s" : ""));
      if (bathVal) bathVal.textContent = baths + (baths === 4 ? "+ Baths" : " Bath" + (baths > 1 ? "s" : ""));
      if (mode === "flat") {
        const price = 200 + beds * 60 + baths * 40;
        animatePrice(price);
        if (calcUnit) calcUnit.textContent = "flat rate";
        if (calcLabel) calcLabel.textContent = "Bond Back Cleaning Estimate";
      } else {
        const hrs = 3 + beds * 1 + baths * 0.8;
        const price = Math.round(hrs * 55);
        animatePrice(price);
        if (calcUnit) calcUnit.textContent = `~${hrs.toFixed(1)} hrs @ $55/hr`;
        if (calcLabel) calcLabel.textContent = "General / Deep Hourly Estimate";
      }
    }

    const bedHandler = () => updateCalc();
    const bathHandler = () => updateCalc();
    if (bedSlider) bedSlider.addEventListener("input", bedHandler);
    if (bathSlider) bathSlider.addEventListener("input", bathHandler);

    const flatHandler = () => { mode = "flat"; tabFlat.classList.add("active"); tabHourly?.classList.remove("active"); updateCalc(); };
    const hourlyHandler = () => { mode = "hourly"; tabHourly.classList.add("active"); tabFlat?.classList.remove("active"); updateCalc(); };
    if (tabFlat) tabFlat.addEventListener("click", flatHandler);
    if (tabHourly) tabHourly.addEventListener("click", hourlyHandler);
    updateCalc();

    /* ─ 10. Testimonials Carousel ─ */
    const tTrack = document.getElementById("testimonialsTrack");
    const tCards = tTrack?.querySelectorAll(".testimonial-card");
    const tPrev = document.getElementById("tPrev");
    const tNext = document.getElementById("tNext");
    const tDotsEl = document.getElementById("tDots");
    let tIdx = 0;
    const tLen = tCards?.length || 0;
    const dots = [];

    if (tDotsEl && tLen > 0) {
      tDotsEl.innerHTML = ""; // Clear existing dots to prevent duplicates
      for (let i = 0; i < tLen; i++) {
        const d = document.createElement("div");
        d.className = "t-dot" + (i === 0 ? " active" : "");
        d.addEventListener("click", () => goToTestimonial(i));
        tDotsEl.appendChild(d);
        dots.push(d);
      }
    }

    function goToTestimonial(idx) {
      tIdx = (idx + tLen) % tLen;
      if (tTrack) tTrack.style.transform = `translateX(calc(-${tIdx * 100}% - ${tIdx * 1.5}rem))`;
      dots.forEach((d, i) => d.classList.toggle("active", i === tIdx));
    }

    if (tTrack && tLen > 0) {
      tTrack.style.width = `calc(${tLen * 100}% + ${(tLen - 1) * 1.5}rem)`;
      tCards.forEach((c) => { c.style.flex = `0 0 calc((100% - ${(tLen - 1) * 1.5}rem) / ${tLen})`; });
    }

    if (tPrev) tPrev.addEventListener("click", () => goToTestimonial(tIdx - 1));
    if (tNext) tNext.addEventListener("click", () => goToTestimonial(tIdx + 1));

    let tAuto = setInterval(() => goToTestimonial(tIdx + 1), 7000);
    const tEnterHandler = () => clearInterval(tAuto);
    const tLeaveHandler = () => { tAuto = setInterval(() => goToTestimonial(tIdx + 1), 7000); };
    tTrack?.addEventListener("mouseenter", tEnterHandler);
    tTrack?.addEventListener("mouseleave", tLeaveHandler);

    /* ─ 11. FAQ Accordion ─ */
    const faqItems = document.querySelectorAll(".faq-item");
    const faqHandlers = [];
    faqItems.forEach((item) => {
      const btn = item.querySelector(".faq-q");
      if (!btn) return;
      const handler = () => {
        const wasActive = item.classList.contains("active");
        faqItems.forEach((i) => i.classList.remove("active"));
        if (!wasActive) item.classList.add("active");
      };
      btn.addEventListener("click", handler);
      faqHandlers.push({ btn, handler });
    });

    /* ─ 12. Multi-step Form ─ */
    const formPanes = document.querySelectorAll(".form-pane");
    const formFill = document.getElementById("formFill");
    const formDots = document.querySelectorAll(".fsd");
    const formBack = document.getElementById("formBack");
    const formNext = document.getElementById("formNext");
    const formSuccess = document.getElementById("formSuccess");
    const formActions = document.getElementById("formActions");
    let step = 0;
    const totalSteps = formPanes.length;

    function updateForm() {
      formPanes.forEach((p, i) => p.classList.toggle("active", i === step));
      formDots.forEach((d, i) => {
        d.classList.toggle("active", i === step);
        d.classList.toggle("done", i < step);
      });
      const fillPct = totalSteps > 1 ? (step / (totalSteps - 1)) * 100 : 0;
      if (formFill) formFill.style.width = fillPct + "%";
      if (formBack) formBack.style.display = step === 0 ? "none" : "inline-flex";
      if (formNext) {
        formNext.innerHTML =
          step === totalSteps - 1
            ? 'Complete <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
            : 'Continue <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
      }
    }

    const formNextHandler = () => {
      if (step < totalSteps - 1) { step++; updateForm(); }
      else {
        formPanes.forEach((p) => p.classList.remove("active"));
        if (formSuccess) formSuccess.style.display = "block";
        if (formActions) formActions.style.display = "none";
        if (formFill) formFill.style.width = "100%";
        formDots.forEach((d) => d.classList.add("done"));
      }
    };
    const formBackHandler = () => { if (step > 0) { step--; updateForm(); } };

    if (formNext) formNext.addEventListener("click", formNextHandler);
    if (formBack) formBack.addEventListener("click", formBackHandler);
    updateForm();

    /* ─ 13. Smooth Anchor Scrolling ─ */
    const anchorHandlers = [];
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      const handler = (e) => {
        const target = link.getAttribute("href");
        if (target === "#") return;
        const el = document.querySelector(target);
        if (!el) return;
        e.preventDefault();
        const offset = 90;
        const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: "smooth" });
      };
      link.addEventListener("click", handler);
      anchorHandlers.push({ link, handler });
    });

    onScroll();

    /* ─ Cleanup ─ */
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeydown);
      if (whyBlocks.length > 0) window.removeEventListener("scroll", onWhyScroll);
      clearInterval(tAuto);
    };
  }, []);

  return null;
}
