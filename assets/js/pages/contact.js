// Centralized Verified Site Configuration (Data Architecture)
        const siteConfig = {
            name: "Rajesh R",
            title: "AI & Data Science Engineering Student",
            email: "rajeshrt905@gmail.com",
            location: "Tamil Nadu, India",
            social: {
                github: "https://github.com/rajeshrt-r",
                linkedin: "https://www.linkedin.com/in/rajesh-r-50ab65355?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
                twitter: "https://x.com/Rajeshrtrj",
                instagram: "https://www.instagram.com/rajesh_the_don_r?igsh=bWkzY3lidzY1OGd3&utm_source=ig_contact_invite"
            }
        };

        // DOM Elements
        const menuToggleBtn = document.getElementById('menu-toggle-btn');
        const mobileNav = document.getElementById('mobile-nav');
        const themeToggleBtn = document.getElementById('theme-toggle-btn');
        const themeIcon = document.getElementById('theme-icon');
        const toastEl = document.getElementById('toast-notify');
        const toastMsg = document.getElementById('toast-msg');

        // Contact Form Elements
        const contactForm = document.getElementById('contact-form');
        const nameInput = document.getElementById('user_name');
        const emailInput = document.getElementById('user_email');
        const subjectInput = document.getElementById('user_subject');
        const messageInput = document.getElementById('user_message');
        const charCounter = document.getElementById('char-counter');
        const submitBtn = document.getElementById('submit-btn');
        const honeypotInput = document.getElementById('form_honeypot_bot');

        // Error message elements
        const nameError = document.getElementById('name-error');
        const emailError = document.getElementById('email-error');
        const subjectError = document.getElementById('subject-error');
        const messageError = document.getElementById('message-error');

        // Feedback Card Elements
        const feedbackCard = document.getElementById('form-feedback-card');
        const copyMessageBtn = document.getElementById('copy-message-btn');
        const openMailtoBtn = document.getElementById('open-mailto-btn');
        const resetFormBtn = document.getElementById('reset-form-btn');
        let preparedEmailBody = "";

        // 1. Mobile Navigation Toggle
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
                    icon.classList.remove('fa-xmark');
                    icon.classList.add('fa-bars');
                }
            });
        }

        // 2. Theme Toggle (Persisted in localStorage)
        const currentTheme = localStorage.getItem('portfolio-theme') || 'dark';
        if (currentTheme === 'light') {
            document.body.classList.add('light-theme');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }

        if (themeToggleBtn) {
            themeToggleBtn.addEventListener('click', () => {
                document.body.classList.toggle('light-theme');
                const isLight = document.body.classList.contains('light-theme');
                if (isLight) {
                    themeIcon.classList.remove('fa-moon');
                    themeIcon.classList.add('fa-sun');
                    localStorage.setItem('portfolio-theme', 'light');
                } else {
                    themeIcon.classList.remove('fa-sun');
                    themeIcon.classList.add('fa-moon');
                    localStorage.setItem('portfolio-theme', 'dark');
                }
            });
        }

        // 4. Toast Notification Utility
        let toastTimeout;
        function showToast(message) {
            clearTimeout(toastTimeout);
            toastMsg.textContent = message;
            toastEl.classList.add('show');
            toastTimeout = setTimeout(() => {
                toastEl.classList.remove('show');
            }, 3000);
        }

        // 5. Copy Buttons (Email & Location)
        const copyButtons = document.querySelectorAll('.copy-btn');
        copyButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const textToCopy = btn.getAttribute('data-copy');
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(textToCopy).then(() => {
                        showToast(`Copied "${textToCopy}" to clipboard!`);
                    }).catch(() => {
                        fallbackCopy(textToCopy);
                    });
                } else {
                    fallbackCopy(textToCopy);
                }
            });
        });

        function fallbackCopy(text) {
            const tempInput = document.createElement('textarea');
            tempInput.value = text;
            tempInput.style.position = 'fixed';
            tempInput.style.left = '-9999px';
            document.body.appendChild(tempInput);
            tempInput.select();
            try {
                document.execCommand('copy');
                showToast(`Copied "${text}" to clipboard!`);
            } catch (err) {
                showToast("Failed to copy. Please select and copy manually.");
            }
            document.body.removeChild(tempInput);
        }

        // 6. Topic Pills quick-select
        const topicPills = document.querySelectorAll('.topic-pill');
        topicPills.forEach(pill => {
            pill.addEventListener('click', () => {
                const subject = pill.getAttribute('data-subject');
                subjectInput.value = subject;
                validateSubject();
                topicPills.forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
                subjectInput.focus();
            });
        });

        // 7. Message Textarea Character Counter
        if (messageInput && charCounter) {
            messageInput.addEventListener('input', () => {
                const count = messageInput.value.length;
                charCounter.textContent = `${count} / 1500`;
                validateMessage();
            });
        }

        // 8. Form Validation Functions
        function validateName() {
            const val = nameInput.value.trim();
            if (val.length < 2) {
                nameError.classList.add('visible');
                nameInput.setAttribute('aria-invalid', 'true');
                nameInput.style.borderColor = 'var(--form-error)';
                return false;
            } else {
                nameError.classList.remove('visible');
                nameInput.setAttribute('aria-invalid', 'false');
                nameInput.style.borderColor = '';
                return true;
            }
        }

        function validateEmail() {
            const val = emailInput.value.trim();
            // Sensible RFC 5322 compatible email format regex
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
            if (!val || !emailPattern.test(val)) {
                emailError.classList.add('visible');
                emailInput.setAttribute('aria-invalid', 'true');
                emailInput.style.borderColor = 'var(--form-error)';
                return false;
            } else {
                emailError.classList.remove('visible');
                emailInput.setAttribute('aria-invalid', 'false');
                emailInput.style.borderColor = '';
                return true;
            }
        }

        function validateSubject() {
            const val = subjectInput.value.trim();
            if (val.length < 2) {
                subjectError.classList.add('visible');
                subjectInput.setAttribute('aria-invalid', 'true');
                subjectInput.style.borderColor = 'var(--form-error)';
                return false;
            } else {
                subjectError.classList.remove('visible');
                subjectInput.setAttribute('aria-invalid', 'false');
                subjectInput.style.borderColor = '';
                return true;
            }
        }

        function validateMessage() {
            const val = messageInput.value.trim();
            if (val.length < 10) {
                messageError.classList.add('visible');
                messageInput.setAttribute('aria-invalid', 'true');
                messageInput.style.borderColor = 'var(--form-error)';
                return false;
            } else {
                messageError.classList.remove('visible');
                messageInput.setAttribute('aria-invalid', 'false');
                messageInput.style.borderColor = '';
                return true;
            }
        }

        nameInput.addEventListener('blur', validateName);
        emailInput.addEventListener('blur', validateEmail);
        subjectInput.addEventListener('blur', validateSubject);
        messageInput.addEventListener('blur', validateMessage);

        // 9. Form Submission Handling (Formspree + Mailto fallback)
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Bot check (honeypot)
            if (honeypotInput.value !== '') {
                console.warn('Bot detected via honeypot.');
                return;
            }

            const isNameValid = validateName();
            const isEmailValid = validateEmail();
            const isSubjectValid = validateSubject();
            const isMessageValid = validateMessage();

            if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid) {
                showToast("Please fix the errors in the form.");
                const firstInvalidField = [
                    [isNameValid, nameInput],
                    [isEmailValid, emailInput],
                    [isSubjectValid, subjectInput],
                    [isMessageValid, messageInput]
                ].find(([isValid]) => !isValid);
                if (firstInvalidField) firstInvalidField[1].focus();
                return;
            }

            // Disable submit button temporarily
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> <span>Sending...</span>';

            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const subject = subjectInput.value.trim();
            const message = messageInput.value.trim();

            preparedEmailBody = `Hello Rajesh,\n\n${message}\n\n---\nFrom: ${name}\nEmail: ${email}`;

            // Build mailto URL as fallback
            const mailtoUrl = `mailto:${encodeURIComponent(siteConfig.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(preparedEmailBody)}`;
            if (openMailtoBtn) {
                openMailtoBtn.href = mailtoUrl;
            }

            // Try FormSubmit.co AJAX submission (delivers directly to siteConfig.email)
            const formData = new FormData();
            formData.append('name', name);
            formData.append('email', email);
            formData.append('subject', subject);
            formData.append('message', message);
            formData.append('_subject', `Portfolio Contact: ${subject}`);
            formData.append('_template', 'table');

            let shouldOpenMailtoFallback = false;
            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });

                const result = await response.json().catch(() => ({}));

                if (response.ok && String(result.success) === 'true') {
                    showToast("Message sent successfully!");
                    // Reveal feedback card with success message
                    document.getElementById('feedback-text').innerHTML =
                        `Your message has been sent to <strong>${siteConfig.email}</strong>. I'll get back to you soon!`;
                    feedbackCard.querySelector('.feedback-header i').className = 'fa-solid fa-circle-check';
                    feedbackCard.querySelector('.feedback-header span').textContent = 'Message Sent Successfully';
                } else {
                    throw new Error('Form backend rejected the submission');
                }
            } catch (err) {
                console.warn('Formspree submission failed, falling back to mailto:', err);
                showToast("Opening your email client as fallback...");
                shouldOpenMailtoFallback = true;
            }

            // Reveal feedback card
            setTimeout(() => {
                feedbackCard.classList.add('visible');
                feedbackCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> <span>Send Message</span> <i class="fa-solid fa-arrow-right"></i>';

                // Open the email client only when the form service failed.
                if (shouldOpenMailtoFallback) {
                    window.location.href = mailtoUrl;
                }
            }, 600);
        });

        // 10. Copy Prepared Message button
        if (copyMessageBtn) {
            copyMessageBtn.addEventListener('click', () => {
                if (preparedEmailBody) {
                    fallbackCopy(preparedEmailBody);
                } else {
                    showToast("No prepared message found yet.");
                }
            });
        }

        // 11. Send Another Message Reset
        if (resetFormBtn) {
            resetFormBtn.addEventListener('click', () => {
                contactForm.reset();
                charCounter.textContent = '0 / 1500';
                feedbackCard.classList.remove('visible');
                topicPills.forEach(p => p.classList.remove('active'));
                nameInput.style.borderColor = '';
                emailInput.style.borderColor = '';
                subjectInput.style.borderColor = '';
                messageInput.style.borderColor = '';
                showToast("Form cleared.");
                nameInput.focus();
            });
        }

        // 12. Scoped expanding signal ripples background animation for #cta section only.
        const ctaSection = document.getElementById('cta');
        const ctaCanvas = ctaSection?.querySelector('.cta-signal');
        const ctaCtx = ctaCanvas?.getContext('2d');

        if (ctaSection && ctaCanvas && ctaCtx) {
            const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
            let ctaWidth = 0;
            let ctaHeight = 0;
            let ctaDpr = 1;
            let ctaFrame = null;
            let lastCtaTick = 0;
            let ctaElapsed = 0;
            let ctaVisible = false;
            let ctaDisposed = false;

            const ringCount = 4;
            const cycleSeconds = 7.2;
            const motes = Array.from({ length: 14 }, (_, index) => ({
                angle: (Math.PI * 2 * index) / 14 + (index % 2) * 0.22,
                speed: 0.12 + (index % 4) * 0.035,
                phase: (index / 14),
                radius: 1.1 + (index % 3) * 0.45
            }));

            const getSignalOrigin = (width, height) => ({
                x: width <= 1024 ? width * 0.5 : width * 0.78,
                y: width <= 1024 ? height * 0.62 : height * 0.52
            });

            const drawCtaSignal = (timeSeconds) => {
                if (ctaDisposed || ctaWidth <= 0 || ctaHeight <= 0) return;

                const isLight = document.body.classList.contains('light-theme');
                const rgb = isLight ? '2, 132, 199' : '12, 242, 255';
                const origin = getSignalOrigin(ctaWidth, ctaHeight);
                const maxRadius = Math.max(240, Math.min(ctaWidth * 0.48, 460));

                ctaCtx.clearRect(0, 0, ctaWidth, ctaHeight);

                // Soft beacon glow at the signal origin
                const beaconGlow = ctaCtx.createRadialGradient(origin.x, origin.y, 0, origin.x, origin.y, 68);
                beaconGlow.addColorStop(0, `rgba(${rgb}, ${isLight ? 0.14 : 0.18})`);
                beaconGlow.addColorStop(1, `rgba(${rgb}, 0)`);
                ctaCtx.fillStyle = beaconGlow;
                ctaCtx.beginPath();
                ctaCtx.arc(origin.x, origin.y, 68, 0, Math.PI * 2);
                ctaCtx.fill();

                // Expanding concentric signal rings
                for (let i = 0; i < ringCount; i++) {
                    const progress = ((timeSeconds / cycleSeconds) + (i / ringCount)) % 1;
                    const eased = 1 - Math.pow(1 - progress, 2);
                    const radius = 18 + eased * maxRadius;
                    const alpha = Math.sin(progress * Math.PI) * (isLight ? 0.18 : 0.2);

                    if (alpha > 0.005) {
                        ctaCtx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
                        ctaCtx.lineWidth = 1.15;
                        ctaCtx.beginPath();
                        ctaCtx.arc(origin.x, origin.y, radius, 0, Math.PI * 2);
                        ctaCtx.stroke();
                    }
                }

                // Subtle outward-drifting signal motes
                motes.forEach((mote) => {
                    const progress = (timeSeconds * mote.speed + mote.phase) % 1;
                    const dist = 24 + progress * (maxRadius * 0.85);
                    const angle = mote.angle + timeSeconds * 0.04;
                    const x = origin.x + Math.cos(angle) * dist;
                    const y = origin.y + Math.sin(angle) * dist * 0.65;
                    const alpha = Math.sin(progress * Math.PI) * (isLight ? 0.34 : 0.42);

                    if (alpha > 0.01) {
                        ctaCtx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
                        ctaCtx.beginPath();
                        ctaCtx.arc(x, y, mote.radius, 0, Math.PI * 2);
                        ctaCtx.fill();
                    }
                });
            };

            const stopCtaSignal = () => {
                if (ctaFrame !== null) {
                    window.cancelAnimationFrame(ctaFrame);
                    ctaFrame = null;
                }
                lastCtaTick = 0;
            };

            const animateCtaSignal = (timestamp) => {
                ctaFrame = null;
                if (!ctaVisible || document.hidden || reducedMotionQuery.matches || ctaDisposed) return;

                if (lastCtaTick > 0) {
                    ctaElapsed += Math.min((timestamp - lastCtaTick) / 1000, 0.05);
                }
                lastCtaTick = timestamp;

                drawCtaSignal(ctaElapsed);
                ctaFrame = window.requestAnimationFrame(animateCtaSignal);
            };

            const startCtaSignal = () => {
                if (ctaFrame !== null || !ctaVisible || document.hidden || reducedMotionQuery.matches || ctaDisposed) return;
                ctaFrame = window.requestAnimationFrame(animateCtaSignal);
            };

            const resizeCtaSignal = () => {
                const bounds = ctaSection.getBoundingClientRect();
                ctaWidth = Math.max(1, Math.round(bounds.width));
                ctaHeight = Math.max(1, Math.round(bounds.height));
                ctaDpr = Math.min(window.devicePixelRatio || 1, 2);

                ctaCanvas.width = Math.round(ctaWidth * ctaDpr);
                ctaCanvas.height = Math.round(ctaHeight * ctaDpr);
                ctaCtx.setTransform(ctaDpr, 0, 0, ctaDpr, 0, 0);

                drawCtaSignal(reducedMotionQuery.matches ? 1.8 : ctaElapsed);
                startCtaSignal();
            };

            const handleCtaSignalMotion = () => {
                stopCtaSignal();
                drawCtaSignal(reducedMotionQuery.matches ? 1.8 : ctaElapsed);
                startCtaSignal();
            };

            const handleCtaSignalVisibility = () => {
                if (document.hidden) {
                    stopCtaSignal();
                } else {
                    drawCtaSignal(reducedMotionQuery.matches ? 1.8 : ctaElapsed);
                    startCtaSignal();
                }
            };

            const ctaObserver = new IntersectionObserver(([entry]) => {
                ctaVisible = entry.isIntersecting;
                if (ctaVisible) {
                    drawCtaSignal(reducedMotionQuery.matches ? 1.8 : ctaElapsed);
                    startCtaSignal();
                } else {
                    stopCtaSignal();
                }
            });

            const ctaResizeObserver = new ResizeObserver(resizeCtaSignal);
            const ctaThemeObserver = new MutationObserver(() => {
                drawCtaSignal(reducedMotionQuery.matches ? 1.8 : ctaElapsed);
            });

            ctaObserver.observe(ctaSection);
            ctaResizeObserver.observe(ctaSection);
            ctaThemeObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });
            document.addEventListener('visibilitychange', handleCtaSignalVisibility);
            window.addEventListener('pageshow', handleCtaSignalVisibility);
            reducedMotionQuery.addEventListener('change', handleCtaSignalMotion);

            resizeCtaSignal();

            window.addEventListener('pagehide', (event) => {
                if (event.persisted) return;
                ctaDisposed = true;
                stopCtaSignal();
                ctaObserver.disconnect();
                ctaResizeObserver.disconnect();
                ctaThemeObserver.disconnect();
                document.removeEventListener('visibilitychange', handleCtaSignalVisibility);
                window.removeEventListener('pageshow', handleCtaSignalVisibility);
                reducedMotionQuery.removeEventListener('change', handleCtaSignalMotion);
            }, { once: true });
        }
