// 1. Certificate Data for Verified Credential Modal
    const certDetailsData = {
      'ai-agents': {
        title: "AI Agents with Large Language Models (LLMs)",
        issuer: "JClick Solutions",
        date: "27 Jul 2026 – 31 Jul 2026",
        id: "JCS/VAC/026/41",
        skills: "AI Agents, Large Language Models (LLMs), Prompt Engineering, Artificial Intelligence, Autonomous Agents",
        svg: `<img src="https://raw.githubusercontent.com/rajeshrt-r/Portfolio-Website/main/assets/images/certifications/ai-agents-llm-jclick-solutions.jpg" alt="AI Agents with Large Language Models (LLMs) Certificate - JClick Solutions" style="width: 100%; height: auto; max-height: 480px; object-fit: contain; border-radius: 6px;">`
      },
      cyber: {
        title: "Cybersecurity & Ethical Hacking",
        issuer: "Cappriciosec University",
        date: "18 Jan 2026",
        id: "8b319c5aaa096add1365",
        skills: "Linux, Go, Python, Social Engineering, Wi-Fi Hacking, Web/API Pentesting, Active Directory Pentesting, Hardware & IoT Hacking",
        svg: `<img src="https://raw.githubusercontent.com/rajeshrt-r/Portfolio-Website/main/assets/images/certifications/cyber-security-and-ethical-hacking-certificate.jpg" alt="Cybersecurity & Ethical Hacking Certificate - Cappriciosec University" style="width: 100%; height: auto; max-height: 480px; object-fit: contain; border-radius: 6px;">`
      },
      java: {
        title: "Java Fundamentals",
        issuer: "Uniq Technologies",
        date: "Jan 2026",
        id: "Reg. No.: UQ25-0379",
        skills: "Core Java, OOP Architecture, Data Structures, Exception Handling, Collections",
        svg: `<img src="https://raw.githubusercontent.com/rajeshrt-r/Portfolio-Website/main/assets/images/certifications/java-certificate.jpg" alt="Java Fundamentals Certificate - Uniq Technologies" style="width: 100%; height: auto; max-height: 480px; object-fit: contain; border-radius: 6px;">`
      },
      uiux: {
        title: "UI & UX Design Internship",
        issuer: "JCS Infotech",
        date: "03 Jun 2026 – 30 Jun 2026",
        id: "Internship Certificate • JCS Infotech",
        skills: "UI Design, UX Design",
        svg: `<img src="https://raw.githubusercontent.com/rajeshrt-r/Portfolio-Website/main/assets/images/certifications/img-20260808-151740.jpg" alt="UI & UX Design Internship Certificate - JCS Infotech" style="width: 100%; height: auto; max-height: 480px; object-fit: contain; border-radius: 6px;">`
      },
      aiml: {
        title: "AI & ML Internship",
        issuer: "MATT Engineering Solutions",
        date: "12 Jan 2026 – 19 Jan 2026",
        id: "Internship Certificate • Issued by K. Ragunathan",
        skills: "Artificial Intelligence, Machine Learning, Data Analysis, Python, Applied ML Workflows",
        svg: `<img src="https://raw.githubusercontent.com/rajeshrt-r/Portfolio-Website/main/assets/images/certifications/img-20260808-144310.jpg" alt="AI & ML Internship Certificate - MATT Engineering Solutions" style="width: 100%; height: auto; max-height: 480px; object-fit: contain; border-radius: 6px;">`
      },
      dca: {
        title: "Diploma in Computer Application",
        issuer: "Metro Soft Computers",
        date: "12 Dec 2020 – 06 Mar 2021 (Issued: 25 Mar 2021)",
        id: "Reg. No.: 006312 • Grade: Excellent",
        skills: "Computer Applications, MS Office, Programming Fundamentals, Operating Systems, Office Productivity",
        svg: `<img src="https://raw.githubusercontent.com/rajeshrt-r/Portfolio-Website/main/assets/images/certifications/img-20260808-144839.jpg" alt="Diploma in Computer Application Certificate - Metro Soft Computers" style="width: 100%; height: auto; max-height: 480px; object-fit: contain; border-radius: 6px;">`
      }
    };

    // 2. Modal Controller
    const certModalBackdrop = document.getElementById('cert-modal-backdrop');
    const certModalCloseBtn = document.getElementById('modal-cert-close-btn');
    const modalCertTitle = document.getElementById('modal-cert-title');
    const modalCertIssuer = document.getElementById('modal-cert-issuer');
    const modalCertDate = document.getElementById('modal-cert-date');
    const modalCertId = document.getElementById('modal-cert-id');
    const modalCertSkills = document.getElementById('modal-cert-skills');
    const modalCertSvgBox = document.getElementById('modal-cert-svg-box');

    function openCertModal(key) {
      const data = certDetailsData[key];
      if (!data) return;

      modalCertTitle.textContent = data.title;
      modalCertIssuer.textContent = data.issuer;
      modalCertDate.textContent = data.date;
      modalCertId.textContent = data.id;
      modalCertSkills.textContent = data.skills;
      modalCertSvgBox.innerHTML = data.svg;

      certModalBackdrop.classList.add('open');
      certModalBackdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeCertModal() {
      certModalBackdrop.classList.remove('open');
      certModalBackdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    if (certModalCloseBtn) {
      certModalCloseBtn.addEventListener('click', closeCertModal);
    }

    certModalBackdrop.addEventListener('click', (e) => {
      if (e.target === certModalBackdrop) {
        closeCertModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && certModalBackdrop.classList.contains('open')) {
        closeCertModal();
      }
    });

    // 3. Mobile Navigation Drawer
    const menuToggleBtn = document.getElementById('menu-toggle-btn');
    const mobileNav = document.getElementById('mobile-nav');

    if (menuToggleBtn && mobileNav) {
      menuToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = mobileNav.classList.toggle('open');
        menuToggleBtn.setAttribute('aria-expanded', isOpen);
        const icon = menuToggleBtn.querySelector('i');
        if (isOpen) {
          icon.classList.remove('fa-bars');
          icon.classList.add('fa-xmark');
        } else {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      });

      document.addEventListener('click', (e) => {
        if (!mobileNav.contains(e.target) && !menuToggleBtn.contains(e.target)) {
          mobileNav.classList.remove('open');
          menuToggleBtn.setAttribute('aria-expanded', 'false');
          const icon = menuToggleBtn.querySelector('i');
          if (icon) {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
          }
        }
      });
    }

    // 4. Theme Toggle with LocalStorage Persistence
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const themeIcon = document.getElementById('theme-icon');
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';

    if (savedTheme === 'light') {
      document.body.classList.add('light-theme');
      if (themeIcon) {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
      }
    }

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const isLight = document.body.classList.contains('light-theme');
        if (isLight) {
          if (themeIcon) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
          }
          localStorage.setItem('portfolio-theme', 'light');
        } else {
          if (themeIcon) {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
          }
          localStorage.setItem('portfolio-theme', 'dark');
        }
      });
    }

    // 5. Scroll to top button

    // 6. Scoped ascending growth streams & pathway pulse for #career-progression only.
    const progressionSection = document.getElementById('career-progression');
    const progressionCanvas = progressionSection?.querySelector('.progression-canvas');
    const progressionCtx = progressionCanvas?.getContext('2d');

    if (progressionSection && progressionCanvas && progressionCtx) {
      const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      let progWidth = 0;
      let progHeight = 0;
      let progDpr = 1;
      let progFrame = null;
      let lastProgTick = 0;
      let progElapsed = 0;
      let progVisible = false;
      let progDisposed = false;
      let growthBars = [];

      const pathwayTracks = [
        { yRatio: 0.68, speed: 0.16, phase: 0.0, alpha: 0.11 },
        { yRatio: 0.76, speed: 0.21, phase: 0.38, alpha: 0.15 },
        { yRatio: 0.84, speed: 0.14, phase: 0.72, alpha: 0.09 }
      ];

      const buildGrowthBars = (width) => {
        const count = width <= 640 ? 14 : width <= 1024 ? 20 : 26;
        growthBars = Array.from({ length: count }, (_, idx) => {
          const xNorm = (idx + 0.5) / count;
          return {
            xNorm,
            speed: 0.14 + (idx % 5) * 0.032,
            phase: (idx * 0.37) % 1,
            maxHeight: 28 + xNorm * 58 + (idx % 3) * 12,
            width: idx % 3 === 0 ? 2 : 1.5,
            baseAlpha: 0.08 + xNorm * 0.12
          };
        });
      };

      const drawGrowthFramework = (timeSeconds) => {
        if (progDisposed || progWidth <= 0 || progHeight <= 0) return;

        const isLight = document.body.classList.contains('light-theme');
        const rgb = isLight ? '2, 132, 199' : '12, 242, 255';

        progressionCtx.clearRect(0, 0, progWidth, progHeight);

        // Subtle horizontal progression tracks + left-to-right glowing pulses
        pathwayTracks.forEach((track) => {
          const y = progHeight * track.yRatio;

          const lineGrad = progressionCtx.createLinearGradient(0, y, progWidth, y);
          lineGrad.addColorStop(0, `rgba(${rgb}, 0)`);
          lineGrad.addColorStop(0.18, `rgba(${rgb}, ${(track.alpha * 0.45).toFixed(3)})`);
          lineGrad.addColorStop(0.82, `rgba(${rgb}, ${(track.alpha * 0.75).toFixed(3)})`);
          lineGrad.addColorStop(1, `rgba(${rgb}, 0)`);

          progressionCtx.strokeStyle = lineGrad;
          progressionCtx.lineWidth = 1;
          progressionCtx.beginPath();
          progressionCtx.moveTo(0, y);
          progressionCtx.lineTo(progWidth, y);
          progressionCtx.stroke();

          const pulsePos = ((timeSeconds * track.speed + track.phase) % 1.2) - 0.1;
          const pulseX = pulsePos * progWidth;
          const trailWidth = Math.min(140, progWidth * 0.16);

          const pulseGrad = progressionCtx.createLinearGradient(pulseX - trailWidth, y, pulseX, y);
          pulseGrad.addColorStop(0, `rgba(${rgb}, 0)`);
          pulseGrad.addColorStop(0.7, `rgba(${rgb}, ${(track.alpha * 1.4).toFixed(3)})`);
          pulseGrad.addColorStop(1, `rgba(${rgb}, ${(track.alpha * 2.4).toFixed(3)})`);

          progressionCtx.strokeStyle = pulseGrad;
          progressionCtx.lineWidth = 1.6;
          progressionCtx.beginPath();
          progressionCtx.moveTo(pulseX - trailWidth, y);
          progressionCtx.lineTo(pulseX, y);
          progressionCtx.stroke();

          progressionCtx.fillStyle = `rgba(${rgb}, ${(track.alpha * 2.8).toFixed(3)})`;
          progressionCtx.beginPath();
          progressionCtx.arc(pulseX, y, 2.1, 0, Math.PI * 2);
          progressionCtx.fill();
        });

        // Ascending light-streams rising from bottom horizon toward the right
        growthBars.forEach((bar) => {
          const progress = (timeSeconds * bar.speed + bar.phase) % 1;
          const x = bar.xNorm * progWidth;
          const bottomY = progHeight - progress * (progHeight * 0.62);
          const topY = bottomY - bar.maxHeight;
          const fadeAlpha = Math.sin(progress * Math.PI) * bar.baseAlpha * (isLight ? 1.15 : 1);

          if (fadeAlpha <= 0.005) return;

          const barGrad = progressionCtx.createLinearGradient(x, bottomY, x, topY);
          barGrad.addColorStop(0, `rgba(${rgb}, 0)`);
          barGrad.addColorStop(0.45, `rgba(${rgb}, ${fadeAlpha.toFixed(3)})`);
          barGrad.addColorStop(1, `rgba(${rgb}, ${(fadeAlpha * 1.5).toFixed(3)})`);

          progressionCtx.strokeStyle = barGrad;
          progressionCtx.lineWidth = bar.width;
          progressionCtx.beginPath();
          progressionCtx.moveTo(x, bottomY);
          progressionCtx.lineTo(x, topY);
          progressionCtx.stroke();

          progressionCtx.fillStyle = `rgba(${rgb}, ${(fadeAlpha * 1.8).toFixed(3)})`;
          progressionCtx.beginPath();
          progressionCtx.arc(x, topY, 1.4, 0, Math.PI * 2);
          progressionCtx.fill();
        });
      };

      const stopGrowthAnimation = () => {
        if (progFrame !== null) {
          window.cancelAnimationFrame(progFrame);
          progFrame = null;
        }
        lastProgTick = 0;
      };

      const animateGrowthFramework = (timestamp) => {
        progFrame = null;
        if (!progVisible || document.hidden || reducedMotionQuery.matches || progDisposed) return;

        if (lastProgTick > 0) {
          progElapsed += Math.min((timestamp - lastProgTick) / 1000, 0.05);
        }
        lastProgTick = timestamp;

        drawGrowthFramework(progElapsed);
        progFrame = window.requestAnimationFrame(animateGrowthFramework);
      };

      const startGrowthAnimation = () => {
        if (progFrame !== null || !progVisible || document.hidden || reducedMotionQuery.matches || progDisposed) return;
        progFrame = window.requestAnimationFrame(animateGrowthFramework);
      };

      const resizeGrowthCanvas = () => {
        const bounds = progressionSection.getBoundingClientRect();
        progWidth = Math.max(1, Math.round(bounds.width));
        progHeight = Math.max(1, Math.round(bounds.height));
        progDpr = Math.min(window.devicePixelRatio || 1, 2);

        progressionCanvas.width = Math.round(progWidth * progDpr);
        progressionCanvas.height = Math.round(progHeight * progDpr);
        progressionCtx.setTransform(progDpr, 0, 0, progDpr, 0, 0);

        buildGrowthBars(progWidth);
        drawGrowthFramework(reducedMotionQuery.matches ? 2.4 : progElapsed);
        startGrowthAnimation();
      };

      const handleGrowthMotion = () => {
        stopGrowthAnimation();
        drawGrowthFramework(reducedMotionQuery.matches ? 2.4 : progElapsed);
        startGrowthAnimation();
      };

      const handleGrowthVisibility = () => {
        if (document.hidden) {
          stopGrowthAnimation();
        } else {
          drawGrowthFramework(reducedMotionQuery.matches ? 2.4 : progElapsed);
          startGrowthAnimation();
        }
      };

      const progObserver = new IntersectionObserver(([entry]) => {
        progVisible = entry.isIntersecting;
        if (progVisible) {
          drawGrowthFramework(reducedMotionQuery.matches ? 2.4 : progElapsed);
          startGrowthAnimation();
        } else {
          stopGrowthAnimation();
        }
      });

      const progResizeObserver = new ResizeObserver(resizeGrowthCanvas);
      const progThemeObserver = new MutationObserver(() => {
        drawGrowthFramework(reducedMotionQuery.matches ? 2.4 : progElapsed);
      });

      progObserver.observe(progressionSection);
      progResizeObserver.observe(progressionSection);
      progThemeObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });
      document.addEventListener('visibilitychange', handleGrowthVisibility);
      window.addEventListener('pageshow', handleGrowthVisibility);
      reducedMotionQuery.addEventListener('change', handleGrowthMotion);

      resizeGrowthCanvas();

      window.addEventListener('pagehide', (event) => {
        if (event.persisted) return;
        progDisposed = true;
        stopGrowthAnimation();
        progObserver.disconnect();
        progResizeObserver.disconnect();
        progThemeObserver.disconnect();
        document.removeEventListener('visibilitychange', handleGrowthVisibility);
        window.removeEventListener('pageshow', handleGrowthVisibility);
        reducedMotionQuery.removeEventListener('change', handleGrowthMotion);
      }, { once: true });
    }
