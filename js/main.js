/**
 * SteelTech Solutions — Main JavaScript
 */
(function() {
    'use strict';
    const loader = document.getElementById('loader');
    const header = document.getElementById('header');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const toast = document.getElementById('toast');
    const contactForm = document.getElementById('contactForm');

    function hideLoader() {
        if (!loader) return;
        setTimeout(() => { loader.classList.add('hidden'); document.body.style.overflow = ''; }, 1800);
    }
    window.addEventListener('load', hideLoader);
    setTimeout(hideLoader, 3000);

    function handleHeaderScroll() {
        if (!header) return;
        header.classList.toggle('scrolled', window.scrollY > 50);
    }
    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll();

    function toggleMobileMenu() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    }
    if (hamburger) hamburger.addEventListener('click', toggleMobileMenu);
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => { if (navLinks.classList.contains('active')) toggleMobileMenu(); });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerHeight = header ? header.offsetHeight : 0;
                window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - headerHeight, behavior: 'smooth' });
            }
        });
    });

    const revealElements = document.querySelectorAll('.section-header, .about-content, .about-visual, .stat-card, .solution-card, .process-step, .contact-content, .contact-form-wrapper');
    function handleReveal() {
        revealElements.forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight - 100) el.classList.add('visible');
        });
    }
    revealElements.forEach(el => el.classList.add('reveal'));
    window.addEventListener('scroll', handleReveal, { passive: true });
    handleReveal();

    const counters = document.querySelectorAll('.counter, .hero-stat-value[data-count]');
    let countersAnimated = new Set();
    function animateCounter(el) {
        const target = parseInt(el.dataset.target || el.dataset.count);
        if (!target || countersAnimated.has(el)) return;
        countersAnimated.add(el);
        const duration = el.classList.contains('hero-stat-value') ? 1500 : 2000;
        const startTime = performance.now();
        function update(currentTime) {
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 4);
            el.textContent = Math.floor(easeProgress * target).toLocaleString();
            if (progress < 1) requestAnimationFrame(update);
            else el.textContent = target.toLocaleString();
        }
        requestAnimationFrame(update);
    }
    function handleCounters() {
        counters.forEach(counter => { if (counter.getBoundingClientRect().top < window.innerHeight - 50) animateCounter(counter); });
    }
    window.addEventListener('scroll', handleCounters, { passive: true });
    setTimeout(handleCounters, 2000);

    window.downloadBrochure = function(solutionType) {
        const brochures = {
            scheme: { title: 'Scheme Design Brochure', items: ['Architectural concept development for steel structures','Spatial layout optimization and floor planning','Structural system selection and comparison','Feasibility analysis and preliminary cost estimation','BIM 3D modeling and visualization','Building code compliance review','Environmental and sustainability assessment'] },
            structural: { title: 'Structural Design Brochure', items: ['Load analysis: dead, live, wind, seismic, snow loads','Member sizing and optimization (beams, columns, bracing)','Connection design: moment, shear, and pinned connections','Foundation design coordination','Compliance with AISC, Eurocode, GB standards','Finite element analysis (FEA)','Progressive collapse analysis'] },
            detailing: { title: 'Detailing Design Brochure', items: ['Tekla Structures 3D modeling and detailing','Shop drawings: fabrication and assembly details','Erection drawings with sequencing plans','CNC data generation for automated manufacturing','Bill of Materials (BOM) and quantity take-offs','Clash detection and coordination','As-built documentation'] },
            manufacturing: { title: 'Steel Manufacturing Brochure', items: ['CNC plasma/oxy-fuel cutting','CNC drilling and milling','Robotic and manual welding (MIG, MAG, SAW)','Hot-dip galvanizing per ASTM A123','Shot blasting and surface preparation','Paint coating systems (epoxy, polyurethane)','Quality inspection and testing (UT, MT, PT)'] },
            installation: { title: 'Installation Guidance Brochure', items: ['On-site supervision by certified engineers','Erection sequencing and methodology plans','Crane lift planning and rigging design','Safety management and hazard assessment','Quality inspection at each stage','Alignment and leveling procedures','Final inspection and handover documentation'] }
        };
        const b = brochures[solutionType];
        if (!b) return;
        const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
        const content = `# SteelTech Solutions — ${b.title}\n\n**Prefabricated Steel Structure Solutions**\n\n---\n\n## Overview\n\n${b.title} is one of our core service offerings, designed to deliver precision-engineered steel structures with optimal performance, cost efficiency, and rapid construction timelines.\n\n## Key Capabilities\n\n${b.items.map(item => `- ${item}`).join('\n')}\n\n## Why Choose SteelTech?\n\n- **500+** projects completed worldwide\n- **30+** countries served across 4 continents\n- **120,000+** tons annual production capacity\n- **200+** expert engineers and specialists\n- **15+** years of industry experience\n- **99%** client satisfaction rate\n\n## Our Process\n\n1. **Consultation** — Understand your requirements\n2. **Design & Engineering** — Create optimized solutions\n3. **Fabrication** — Precision manufacturing\n4. **Delivery & Install** — Global logistics and supervision\n\n## Contact Us\n\n- **Email:** info@steeltech-solutions.com\n- **Phone:** +86 123 4567 8900\n- **Address:** Building 8, Industrial Park, Shanghai, China\n\n---\n\n*Document generated on ${date}*\n*SteelTech Solutions — Building the Future with Prefabricated Steel*\n`;
        const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `SteelTech-${solutionType}-brochure.md`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        showToast('Brochure downloaded successfully!', 'success');
    };

    let toastTimeout;
    function showToast(message, type) {
        if (!toast) return;
        const title = toast.querySelector('.toast-title');
        const msg = toast.querySelector('.toast-message');
        if (title) title.textContent = type === 'success' ? 'Success' : 'Info';
        if (msg) msg.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => toast.classList.remove('show'), 4000);
    }

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());
            if (!data.name || !data.email || !data.message) { showToast('Please fill in all required fields.', 'error'); return; }
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = 'Sending...';
            submitBtn.disabled = true;
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                contactForm.reset();
                showToast('Your inquiry has been sent successfully! We will contact you soon.', 'success');
            }, 1500);
        });
    }

    const heroContent = document.querySelector('.hero-content');
    const heroGlow = document.querySelector('.hero-glow');
    window.addEventListener('scroll', function() {
        const scrollY = window.scrollY;
        if (scrollY < window.innerHeight) {
            const progress = scrollY / window.innerHeight;
            if (heroContent) { heroContent.style.transform = `translateY(${scrollY * 0.3}px)`; heroContent.style.opacity = 1 - progress * 0.8; }
            if (heroGlow) heroGlow.style.transform = `translateX(-50%) translateY(${scrollY * 0.2}px) scale(${1 + progress * 0.2})`;
        }
    }, { passive: true });

    const sections = document.querySelectorAll('section[id]');
    const navLinkEls = document.querySelectorAll('.nav-link');
    window.addEventListener('scroll', function() {
        const scrollPos = window.scrollY + 100;
        sections.forEach(section => {
            const top = section.offsetTop, height = section.offsetHeight, id = section.getAttribute('id');
            if (scrollPos >= top && scrollPos < top + height) {
                navLinkEls.forEach(link => { link.classList.remove('active'); if (link.getAttribute('href') === `#${id}`) link.classList.add('active'); });
            }
        });
    }, { passive: true });

    document.addEventListener('keydown', function(e) { if (e.key === 'Escape' && navLinks.classList.contains('active')) toggleMobileMenu(); });

    let resizeTimeout;
    window.addEventListener('resize', function() { clearTimeout(resizeTimeout); resizeTimeout = setTimeout(handleHeaderScroll, 100); });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        revealElements.forEach(el => el.classList.add('visible'));
        if (heroContent) heroContent.style.transform = '';
    }
})();
