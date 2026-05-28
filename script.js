document.addEventListener('DOMContentLoaded', () => {
    const introOverlay = document.getElementById('intro-overlay');
    const skipIntroBtn = document.getElementById('skip-intro');
    const profileSlides = document.getElementById('community');
    const mainContent = document.getElementById('main-content');
    const skipSlidesBtn = document.getElementById('skip-slides');

    // Intro Transition Logic
    const enterWebsite = (skipToMain = false) => {
        gsap.to(introOverlay, {
            opacity: 0,
            duration: 1,
            onComplete: () => {
                introOverlay.classList.add('hidden');
                if (skipToMain) {
                    mainContent.classList.remove('hidden');
                    initMainAnimations();
                } else {
                    profileSlides.classList.remove('hidden');
                    startProfileSlides();
                }
            }
        });
    };

    skipIntroBtn.addEventListener('click', () => enterWebsite(true));

    // Auto-transition after 5 seconds if not clicked
    setTimeout(() => {
        if (!introOverlay.classList.contains('hidden')) {
            enterWebsite();
        }
    }, 6000);

    const profiles = [
        {
            name: "Amina Yusuf",
            role: "Renewable Energy Research Volunteer",
            bio: "Focused on sustainable innovation and clean-energy solutions for African communities.",
            img: "https://images.unsplash.com/photo-1531123897727-8f129e16fd3c?q=80&w=1974&auto=format&fit=crop"
        },
        {
            name: "Daniel Okeke",
            role: "AI & Smart Systems Contributor",
            bio: "Passionate about intelligent systems, automation, and future technology.",
            img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop"
        },
        {
            name: "Fatima Bello",
            role: "Community Development Coordinator",
            bio: "Helping connect innovation, people, and social impact together.",
            img: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?q=80&w=1974&auto=format&fit=crop"
        }
    ];

    let currentSlide = 0;
    const slideContainer = document.getElementById('slide-container');

    const renderSlides = () => {
        slideContainer.innerHTML = profiles.map((p, i) => `
            <div class="profile-card glass-card ${i === 0 ? 'active' : ''}" data-index="${i}">
                <img src="${p.img}" alt="${p.name}" class="profile-img">
                <div class="profile-info">
                    <span class="profile-role">${p.role}</span>
                    <h3 class="glow-text">${p.name}</h3>
                    <p class="profile-bio">"${p.bio}"</p>
                </div>
            </div>
        `).join('');
    };

    const showSlide = (index) => {
        const cards = document.querySelectorAll('.profile-card');
        cards.forEach(card => card.classList.remove('active'));
        cards[index].classList.add('active');

        gsap.fromTo(cards[index].querySelector('.profile-info'),
            { x: 50, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.8 }
        );
    };

    const nextSlide = () => {
        currentSlide = (currentSlide + 1) % profiles.length;
        showSlide(currentSlide);
    };

    const prevSlide = () => {
        currentSlide = (currentSlide - 1 + profiles.length) % profiles.length;
        showSlide(currentSlide);
    };

    document.getElementById('next-slide').addEventListener('click', nextSlide);
    document.getElementById('prev-slide').addEventListener('click', prevSlide);

    let slideInterval;
    const startProfileSlides = () => {
        renderSlides();
        showSlide(0);
        slideInterval = setInterval(nextSlide, 5000);

        // Populate Mobile Drawer Profiles
        const drawerContainer = document.getElementById('drawer-profiles-container');
        if (drawerContainer) {
            profiles.forEach(p => {
                const card = document.createElement('div');
                card.className = 'drawer-profile-card';
                card.innerHTML = `
                    <h4>${p.name}</h4>
                    <span class="role">${p.role}</span>
                    <p>${p.bio}</p>
                `;
                drawerContainer.appendChild(card);
            });
        }
    };

    skipSlidesBtn.addEventListener('click', () => {
        clearInterval(slideInterval);
        profileSlides.classList.add('hidden');
        mainContent.classList.remove('hidden');
        initMainAnimations();
    });

    const projects = [
        { title: "Solar Grid Alpha", year: 2024, category: "Energy", img: "https://images.unsplash.com/photo-1508514177221-18d1427d5e4f?q=80&w=2070&auto=format&fit=crop" },
        { title: "AI Waste Sorter", year: 2025, category: "AI", img: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=2020&auto=format&fit=crop" },
        { title: "Ocean Clean Tech", year: 2024, category: "Climate", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop" },
        { title: "Smart Agri-Drone", year: 2026, category: "AI", img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2089&auto=format&fit=crop" },
    ];

    const renderProjects = (filterYear = 'all', filterCat = 'all') => {
        const grid = document.getElementById('projects-grid');
        const filtered = projects.filter(p =>
            (filterYear === 'all' || p.year.toString() === filterYear) &&
            (filterCat === 'all' || p.category === filterCat)
        );

        grid.innerHTML = filtered.map(p => `
            <div class="project-card glass-card">
                <img src="${p.img}" class="project-img">
                <div class="project-overlay">
                    <span>${p.year} | ${p.category}</span>
                    <h3>${p.title}</h3>
                </div>
            </div>
        `).join('');
    };

    document.getElementById('year-filter').addEventListener('change', (e) => renderProjects(e.target.value, document.getElementById('category-filter').value));
    document.getElementById('category-filter').addEventListener('change', (e) => renderProjects(document.getElementById('year-filter').value, e.target.value));

    const initMainAnimations = () => {
        gsap.registerPlugin(ScrollTrigger);

        // Hero Particles
        const heroParticles = document.getElementById('hero-particles');
        for (let i = 0; i < 50; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            p.style.cssText = `
                position: absolute;
                width: ${Math.random() * 3}px;
                height: ${Math.random() * 3}px;
                background: var(--neon-cyan);
                border-radius: 50%;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                opacity: ${Math.random()};
            `;
            heroParticles.appendChild(p);

            gsap.to(p, {
                y: "-=100",
                x: `+=${(Math.random() - 0.5) * 50}`,
                opacity: 0,
                duration: 2 + Math.random() * 3,
                repeat: -1,
                delay: Math.random() * 5,
                ease: "power1.out"
            });
        }

        // Ambient Light Float
        gsap.to(".ambient-light", {
            x: "random(-100, 100)",
            y: "random(-100, 100)",
            duration: 10,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

        // Mobile Drawer Logic
        const btnOpenMenu = document.getElementById('btn-open-menu');
        const btnCloseMenu = document.getElementById('btn-close-menu');
        const menuDrawer = document.getElementById('menu-drawer');

        const btnOpenProfiles = document.getElementById('btn-open-profiles');
        const btnCloseProfiles = document.getElementById('btn-close-profiles');
        const profileDrawer = document.getElementById('profile-drawer');

        if (btnOpenMenu) {
            btnOpenMenu.addEventListener('click', (e) => {
                e.preventDefault();
                menuDrawer.classList.add('active');
            });
        }
        if (btnCloseMenu) {
            btnCloseMenu.addEventListener('click', () => {
                menuDrawer.classList.remove('active');
            });
        }

        if (btnOpenProfiles) {
            btnOpenProfiles.addEventListener('click', (e) => {
                e.preventDefault();
                profileDrawer.classList.add('active');
            });
        }
        if (btnCloseProfiles) {
            btnCloseProfiles.addEventListener('click', () => {
                profileDrawer.classList.remove('active');
            });
        }

        // Close drawers on link click
        document.querySelectorAll('.drawer-link').forEach(link => {
            link.addEventListener('click', () => {
                menuDrawer.classList.remove('active');
            });
        });

        gsap.from(".hero-title", { y: 50, opacity: 0, duration: 1, delay: 0.5 });
        gsap.from(".hero-subtitle", { y: 30, opacity: 0, duration: 1, delay: 0.8 });
        gsap.from(".hero-btns", { y: 20, opacity: 0, duration: 1, delay: 1.1 });

        // Stats Counter
        const counters = document.querySelectorAll('.counter');
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            gsap.to(counter, {
                innerText: target,
                duration: 2,
                snap: { innerText: 1 },
                scrollTrigger: {
                    trigger: counter,
                    start: "top 80%"
                }
            });
        });

        // Reveal sections
        gsap.utils.toArray('.section').forEach(section => {
            gsap.from(section.children, {
                opacity: 0,
                y: 30,
                stagger: 0.2,
                duration: 1,
                scrollTrigger: {
                    trigger: section,
                    start: "top 75%",
                    toggleActions: "play none none none"
                }
            });
        });

        renderProjects();
        initSurveyLogic();
    };

    const initSurveyLogic = () => {
        const surveyModal = document.getElementById('survey-modal');
        const openSurveyBtns = document.querySelectorAll('.open-survey-btn');
        const closeSurveyBtn = document.getElementById('close-survey');
        const surveyForm = document.getElementById('electricity-survey');
        const surveySuccess = document.getElementById('survey-success');
        const progressBar = id => document.getElementById(id);

        let currentStep = 1;

        openSurveyBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                surveyModal.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
            });
        });

        const closeSurvey = () => {
            surveyModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
            resetSurvey();
        };

        closeSurveyBtn.addEventListener('click', closeSurvey);

        const resetSurvey = () => {
            currentStep = 1;
            updateStep();
            surveyForm.classList.remove('hidden');
            surveySuccess.classList.add('hidden');
            surveyForm.reset();
        };

        const updateStep = () => {
            document.querySelectorAll('.survey-step').forEach(step => {
                step.classList.remove('active');
                if (parseInt(step.dataset.step) === currentStep) {
                    step.classList.add('active');
                }
            });

            // Update Progress Bar
            const progress = (currentStep / 4) * 100;
            progressBar('survey-progress-bar').style.width = `${progress}%`;

            // Update Dots
            document.querySelectorAll('.step-dot').forEach((dot, index) => {
                dot.classList.remove('active');
                if (index < currentStep) dot.classList.add('active');
            });
        };

        document.querySelectorAll('.next-step').forEach(btn => {
            btn.addEventListener('click', () => {
                // Basic validation for current step
                const currentFields = document.querySelector(`.survey-step[data-step="${currentStep}"]`).querySelectorAll('input[required], select[required]');
                let valid = true;
                currentFields.forEach(f => {
                    if (!f.value) {
                        f.style.borderColor = 'red';
                        valid = false;
                    } else {
                        f.style.borderColor = '';
                    }
                });

                if (valid && currentStep < 4) {
                    currentStep++;
                    updateStep();
                }
            });
        });

        document.querySelectorAll('.prev-step').forEach(btn => {
            btn.addEventListener('click', () => {
                if (currentStep > 1) {
                    currentStep--;
                    updateStep();
                }
            });
        });

        surveyForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Mock submission to LocalStorage for Admin Dashboard
            const formData = new FormData(surveyForm);
            const data = Object.fromEntries(formData.entries());
            data.timestamp = new Date().toLocaleString();
            data.id = Date.now();

            const existingResponses = JSON.parse(localStorage.getItem('nova_survey_responses') || '[]');
            existingResponses.push(data);
            localStorage.setItem('nova_survey_responses', JSON.stringify(existingResponses));

            // Show success
            surveyForm.classList.add('hidden');
            surveySuccess.classList.remove('hidden');
        });

        document.getElementById('close-success').addEventListener('click', closeSurvey);
    };
});
