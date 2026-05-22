/**
 * R-Assure – Main JavaScript
 * Handles: Navigation, Calculators, Forms, Animations, Popups
 */

'use strict';

document.addEventListener('DOMContentLoaded', function() {

  // ============================================================
  // BACK TO TOP
  // ============================================================
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('show', window.scrollY > 400);
    });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============================================================
  // NAVBAR SCROLL SHADOW
  // ============================================================
  const navbar = document.querySelector('.navbar-main');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 10) {
        navbar.style.boxShadow = '0 4px 20px rgba(0,51,102,0.15)';
      } else {
        navbar.style.boxShadow = '0 2px 16px rgba(0,51,102,0.10)';
      }
    });
  }

  // ============================================================
  // COUNTER ANIMATION
  // ============================================================
  const counters = document.querySelectorAll('[data-count]');
  let counterObserver;
  if (counters.length) {
    counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => counterObserver.observe(el));
  }


  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'));
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  // ============================================================
  // EMI CALCULATOR
  // ============================================================
  window.calculateEMI = function() {
    const P = parseFloat(document.getElementById('emiLoanAmount')?.value) || 0;
    const r = (parseFloat(document.getElementById('emiRate')?.value) || 0) / 12 / 100;
    const n = (parseFloat(document.getElementById('emiTenure')?.value) || 0) * 12;
    if (P <= 0 || r <= 0 || n <= 0) return;
    const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalAmt = emi * n;
    const totalInt = totalAmt - P;
    const emiEl = document.getElementById('emiResult');
    const totalEl = document.getElementById('emiTotal');
    const intEl = document.getElementById('emiInterest');
    if (emiEl) emiEl.textContent = '₹' + Math.round(emi).toLocaleString('en-IN');
    if (totalEl) totalEl.textContent = '₹' + Math.round(totalAmt).toLocaleString('en-IN');
    if (intEl) intEl.textContent = '₹' + Math.round(totalInt).toLocaleString('en-IN');
  };

  // ============================================================
  // SIP CALCULATOR
  // ============================================================
  window.calculateSIP = function() {
    const P = parseFloat(document.getElementById('sipAmount')?.value) || 0;
    const r = (parseFloat(document.getElementById('sipRate')?.value) || 0) / 12 / 100;
    const n = (parseFloat(document.getElementById('sipYears')?.value) || 0) * 12;
    if (P <= 0 || r <= 0 || n <= 0) return;
    const maturity = P * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    const invested = P * n;
    const returns = maturity - invested;
    const matEl = document.getElementById('sipMaturity');
    const invEl = document.getElementById('sipInvested');
    const retEl = document.getElementById('sipReturns');
    if (matEl) matEl.textContent = '₹' + Math.round(maturity).toLocaleString('en-IN');
    if (invEl) invEl.textContent = '₹' + Math.round(invested).toLocaleString('en-IN');
    if (retEl) retEl.textContent = '₹' + Math.round(returns).toLocaleString('en-IN');
  };


  // ============================================================
  // FD CALCULATOR
  // ============================================================
  window.calculateFD = function() {
    const P = parseFloat(document.getElementById('fdAmount')?.value) || 0;
    const r = parseFloat(document.getElementById('fdRate')?.value) || 0;
    const n = parseFloat(document.getElementById('fdYears')?.value) || 0;
    if (P <= 0 || r <= 0 || n <= 0) return;
    const maturity = P * Math.pow(1 + r / 400, 4 * n);
    const interest = maturity - P;
    const matEl = document.getElementById('fdMaturity');
    const intEl = document.getElementById('fdInterest');
    if (matEl) matEl.textContent = '₹' + Math.round(maturity).toLocaleString('en-IN');
    if (intEl) intEl.textContent = '₹' + Math.round(interest).toLocaleString('en-IN');
  };

  // ============================================================
  // RETIREMENT CALCULATOR
  // ============================================================
  window.calculateRetirement = function() {
    const currentAge = parseFloat(document.getElementById('retCurrentAge')?.value) || 30;
    const retireAge = parseFloat(document.getElementById('retRetireAge')?.value) || 60;
    const monthlyExp = parseFloat(document.getElementById('retMonthlyExp')?.value) || 0;
    const inflation = (parseFloat(document.getElementById('retInflation')?.value) || 6) / 100;
    const returns = (parseFloat(document.getElementById('retReturns')?.value) || 12) / 100;
    const years = retireAge - currentAge;
    if (years <= 0 || monthlyExp <= 0) return;
    const futureMonthly = monthlyExp * Math.pow(1 + inflation, years);
    const corpus = futureMonthly * 12 * 25;
    const monthlyRate = returns / 12;
    const months = years * 12;
    const sipNeeded = corpus / (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
    const corpEl = document.getElementById('retCorpus');
    const sipEl = document.getElementById('retSIP');
    if (corpEl) corpEl.textContent = '₹' + Math.round(corpus).toLocaleString('en-IN');
    if (sipEl) sipEl.textContent = '₹' + Math.round(sipNeeded).toLocaleString('en-IN');
  };

  // ============================================================
  // GOAL CALCULATOR
  // ============================================================
  window.calculateGoal = function() {
    const goal = parseFloat(document.getElementById('goalAmount')?.value) || 0;
    const years = parseFloat(document.getElementById('goalYears')?.value) || 0;
    const rate = (parseFloat(document.getElementById('goalRate')?.value) || 12) / 100;
    if (goal <= 0 || years <= 0) return;
    const monthlyRate = rate / 12;
    const months = years * 12;
    const sip = goal / (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
    const lumpsum = goal / Math.pow(1 + rate, years);
    const sipEl = document.getElementById('goalSIP');
    const lsEl = document.getElementById('goalLumpsum');
    if (sipEl) sipEl.textContent = '₹' + Math.round(sip).toLocaleString('en-IN');
    if (lsEl) lsEl.textContent = '₹' + Math.round(lumpsum).toLocaleString('en-IN');
  };


  // ============================================================
  // FORM VALIDATION
  // ============================================================
  const forms = document.querySelectorAll('.needs-validation');
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        e.stopPropagation();
        form.classList.add('was-validated');
        return;
      }
      form.classList.add('was-validated');
      // AJAX simulation
      const btn = form.querySelector('[type="submit"]');
      const origText = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
      setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = origText;
        form.reset();
        form.classList.remove('was-validated');
        showToast('Thank you! We will contact you shortly.');
      }, 1500);
    });
  });

  // ============================================================
  // MULTI-STEP FORM
  // ============================================================
  window.nextStep = function(current) {
    const currentStep = document.querySelector('.step[data-step="' + current + '"]');
    const inputs = currentStep.querySelectorAll('input[required], select[required]');
    let valid = true;
    inputs.forEach(input => {
      if (!input.checkValidity()) {
        input.classList.add('is-invalid');
        valid = false;
      } else {
        input.classList.remove('is-invalid');
      }
    });
    if (!valid) return;
    currentStep.classList.remove('active');
    const nextStepEl = document.querySelector('.step[data-step="' + (current + 1) + '"]');
    if (nextStepEl) nextStepEl.classList.add('active');
    updateProgress(current + 1);
  };

  window.prevStep = function(current) {
    const currentStep = document.querySelector('.step[data-step="' + current + '"]');
    currentStep.classList.remove('active');
    const prevStepEl = document.querySelector('.step[data-step="' + (current - 1) + '"]');
    if (prevStepEl) prevStepEl.classList.add('active');
    updateProgress(current - 1);
  };

  function updateProgress(step) {
    document.querySelectorAll('.progress-steps .p-step').forEach((el, i) => {
      el.classList.remove('active', 'completed');
      if (i + 1 < step) el.classList.add('completed');
      if (i + 1 === step) el.classList.add('active');
    });
  }


  // ============================================================
  // TOAST NOTIFICATION
  // ============================================================
  window.showToast = function(msg) {
    let toast = document.getElementById('siteToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'siteToast';
      toast.style.cssText = 'position:fixed;top:20px;right:20px;z-index:99999;background:#003366;color:#fff;padding:14px 24px;border-radius:10px;font-size:0.9rem;box-shadow:0 4px 20px rgba(0,0,0,0.2);transform:translateX(120%);transition:transform 0.4s ease;max-width:350px;';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.transform = 'translateX(0)';
    setTimeout(() => { toast.style.transform = 'translateX(120%)'; }, 4000);
  };

  // ============================================================
  // LEAD POPUP (TIMED)
  // ============================================================
  const leadPopup = document.querySelector('.lead-popup-overlay');
  if (leadPopup) {
    // Show after 15 seconds
    setTimeout(() => {
      if (!sessionStorage.getItem('popupShown')) {
        leadPopup.classList.add('show');
        sessionStorage.setItem('popupShown', 'true');
      }
    }, 15000);

    // Exit intent (desktop)
    document.addEventListener('mouseout', function(e) {
      if (e.clientY < 10 && !sessionStorage.getItem('exitPopup')) {
        leadPopup.classList.add('show');
        sessionStorage.setItem('exitPopup', 'true');
      }
    });

    // Close
    leadPopup.querySelectorAll('.close-popup, .popup-close-btn').forEach(btn => {
      btn.addEventListener('click', () => leadPopup.classList.remove('show'));
    });
    leadPopup.addEventListener('click', function(e) {
      if (e.target === leadPopup) leadPopup.classList.remove('show');
    });
  }

  // ============================================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ============================================================
  // AOS INIT (if available)
  // ============================================================
  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 700, once: true, offset: 80 });
  }

  // ============================================================
  // SWIPER INIT (testimonials)
  // ============================================================
  if (typeof Swiper !== 'undefined' && document.querySelector('.testimonial-swiper')) {
    new Swiper('.testimonial-swiper', {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: true,
      autoplay: { delay: 4000 },
      pagination: { el: '.swiper-pagination', clickable: true },
      breakpoints: {
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
      }
    });
  }

  if (typeof Swiper !== 'undefined' && document.querySelector('.partner-swiper')) {
    new Swiper('.partner-swiper', {
      slidesPerView: 2,
      spaceBetween: 16,
      loop: true,
      autoplay: { delay: 2000, disableOnInteraction: false },
      breakpoints: {
        576: { slidesPerView: 3 },
        768: { slidesPerView: 4 },
        1024: { slidesPerView: 6 }
      }
    });
  }

}); // END DOMContentLoaded
