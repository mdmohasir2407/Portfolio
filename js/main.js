// ==========================================
// Portfolio 2026 - Main JavaScript
// ==========================================

        // Safety fallback: force-reveal all [data-aos] content if AOS fails to load
        // or takes too long, so the page is never permanently blank.
        (function () {
            function forceRevealAOS() {
                document.querySelectorAll('[data-aos]').forEach(function (el) {
                    el.classList.add('aos-animate');
                    el.style.opacity = '1';
                    el.style.transform = 'none';
                });
                // After AOS inline styles are set, clear the inline transform
                // from achievement cards so CSS :hover can take over freely
                document.querySelectorAll('.achievement-card').forEach(function (el) {
                    el.style.removeProperty('transform');
                });
            }
            // If AOS library itself never loaded as a global, reveal immediately
            if (typeof AOS === 'undefined') {
                window.addEventListener('DOMContentLoaded', forceRevealAOS);
            }
            // Hard safety net: no matter what, force reveal after 2.5 seconds
            setTimeout(forceRevealAOS, 2500);
        })();


// --- Extracted Script Component ---


        const timelineData = [
            {
                type: 'experience',
                date: 'Sep 2026 - Dec 2026',
                title: 'Data Analyst & AI-ML Intern',
                institution: 'Novi Tech Private, Coimbatore',
                description: 'Worked on data analysis and AI/ML solutions, applying Python, data preprocessing, and machine learning techniques to derive meaningful insights and support data-driven decision-making.'
            },
            {
                type: 'education',
                date: '2025 - 2027 (Pursuing)',
                title: 'MCA - Master of Computer Applications',
                institution: 'Rajiv Gandhi College of Engineering and Technology',
                description: 'Currently pursuing Master of Computer Applications (CGPA: 8.62), specializing in Data Analytics, Python, SQL, and AI/ML solutions.'
            },
            {
                type: 'experience',
                date: 'Aug 2024 - Sep 2024',
                title: 'Web Development Intern',
                institution: 'Ocean Academy, Puducherry',
                description: 'Built responsive and dynamic web applications using HTML, CSS, and JavaScript, improving user experience and collaborating using Git version control.'
            },
            {
                type: 'education',
                date: '2022 - 2025',
                title: 'BCA - Bachelor of Computer Applications',
                institution: 'RAAK Arts and Science College',
                description: 'Completed undergraduate degree in Computer Applications (CGPA: 7.41), focusing on programming, databases, and web development.'
            },
            {
                type: 'education',
                date: '2020 - 2022',
                title: 'HSC - Higher Secondary Certificate (12th)',
                institution: 'VO Chidambaranar Boys Hr. Sec. School',
                description: 'Completed Higher Secondary Education with a score of 75.6%.'
            },
            {
                type: 'education',
                date: '2018 - 2020',
                title: 'SSLC - Secondary School Certificate (10th)',
                institution: 'Perunthalaivar Kamarajar Government Boys High School',
                description: 'Completed Secondary School Education with a score of 68.2%, building a strong academic foundation.'
            }
        ];

        // === SKILL DATA — Grouped by Category (NO DUPLICATES) ===
        const skillCategories = [
            {
                label: 'Frontend',
                icon: 'fas fa-layer-group',
                color: '#00a6ff',
                skills: [
                    { title: 'HTML5', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg', filterClass: '' },
                    { title: 'CSS3', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg', filterClass: '' },
                    { title: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', filterClass: '' }
                ]
            },
            {
                label: 'Backend & Database',
                icon: 'fas fa-server',
                color: '#7000ff',
                skills: [
                    { title: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', filterClass: '' },
                    { title: 'PHP', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg', filterClass: '' },
                    { title: 'MySQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', filterClass: '' },
                    { title: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', filterClass: '' },
                    { title: 'Firebase', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg', filterClass: '' }
                ]
            },
            {
                label: 'Data Analyst',
                icon: 'fas fa-chart-line',
                color: '#10b981',
                skills: [
                    { title: 'Excel', icon: 'fas fa-file-excel' },
                    { title: 'Power BI', icon: 'fas fa-chart-bar' },
                    { title: 'Data Visualization', icon: 'fas fa-chart-pie' }
                ]
            },
            {
                label: 'AI / ML',
                icon: 'fas fa-brain',
                color: '#ff6b6b',
                skills: [
                    { title: 'AI Agents', icon: 'fas fa-robot' },
                    { title: 'Prompt Engineering', icon: 'fas fa-magic' }
                ]
            },
            {
                label: 'Cloud & Tools',
                icon: 'fas fa-cloud-upload-alt',
                color: '#38bdf8',
                skills: [
                    { title: 'Vercel', logo: 'https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/dark/vercel.png', filterClass: '' },
                    { title: 'Netlify', logo: 'https://cdn.simpleicons.org/netlify/00C7B7', filterClass: 'brightness-125' }
                ]
            }
        ];


        // Keep skillData as flat array for any other usage

        const skillData = skillCategories.flatMap(cat => cat.skills.map(s => ({ ...s, badge: '\u2705' })));


        // === ALL PROJECTS DATA (First 3 shown initially, rest on "View All Projects") ===
        const featuredProjectsData = [
            {
                id: 1,
                image: 'assets/images/project_ai_agro.jpg',
                title: 'AI-Agro',
                description: 'Smart AI agriculture system providing crop suggestions, disease detection & weather reports for farmers.',
                link: 'https://ai-agro-assistant-1.onrender.com/',
                buttonText: 'Live View'
            },
            {
                id: 2,
                image: 'assets/images/project_whatsapp.jpg',
                title: 'WhatsApp Clone – Chat Application',
                description: 'A full-featured real-time chat app built with Flask & Firebase — supports messaging, status/stories, call history, file sharing, dark mode, and end-to-end encryption display.',
                link: 'https://github.com/mdmohasir2407/whatsapp--Clone-chat-Application-',
                buttonText: 'View on GitHub'
            },
            {
                id: 3,
                image: 'assets/images/project_campus_nova.jpg',
                title: 'Campus Nova – Student Management',
                description: 'Smart digital campus platform connecting students, teachers, and admins with QR attendance, assignments, timetables, and interactive analytics dashboards.',
                link: 'https://github.com/mdmohasir2407/Student-Management-System',
                buttonText: 'View on GitHub'
            },
            {
                id: 4,
                image: 'assets/images/project_campus_guardian.jpg',
                title: 'Campus Guardian',
                description: 'Smart campus system for managing student leave, late entry, half-day permissions, approvals, parent monitoring, and real-time notifications.',
                link: 'https://github.com/mdmohasir2407/Campus_Guardian_Project',
                buttonText: 'View on GitHub'
            },
            {
                id: 5,
                image: 'assets/images/project_3d_webinar.jpg',
                title: 'LinkedIn Authority – 3D Webinar',
                description: 'Modern, responsive landing page designed to help professionals build their LinkedIn personal brand with content strategy, growth insights, and lead generation.',
                link: 'https://3d-webinor.vercel.app',
                buttonText: 'Live View'
            },
            {
                id: 6,
                image: 'assets/images/project_bike_management.jpg',
                title: 'Bike Management System',
                description: 'Web-based application designed to efficiently manage bike details, customer information, bookings, and overall showroom records.',
                link: 'https://github.com/mdmohasir2407/Bike-Management-System',
                buttonText: 'View on GitHub'
            }
        ];

        function loadMoreProjects() {
            const grid = document.getElementById('featured-projects-grid');
            const buttonContainer = document.getElementById('view-all-projects-btn-container');
            if (!grid) return;

            featuredProjectsData.slice(3).forEach(project => {
                grid.appendChild(createProjectCard(project));
            });

            if (buttonContainer) buttonContainer.style.display = 'none';
            if (typeof AOS !== 'undefined') AOS.refresh();
        }

        // All Certificates Data
        const allCertificatesData = [
            { img: "assets/images/Data analyst master class.png", title: "30 Days MasterClass in Data Analytics", issuer: "NoviTech R&D - May–Jun 2026" },
            { img: "assets/images/SQL_Certificate.jpg", title: "SQL Fundamentals & Database Management", issuer: "World Tech University - Nov 2026" },
            { img: "assets/images/PowerBiCertificate.jpg", title: "Power BI Data Visualization & Business Intelligence", issuer: "Edunet Foundation - Nov 2026" },
            { img: "assets/images/Python certificate Ocean Academy.jpeg", title: "Diploma in Python Programming", issuer: "Ocean Academy - Sep–Nov 2024" },
            { img: "assets/images/AI_IBM_Certificate.png", title: "Artificial Intelligence Foundations – IBM", issuer: "IBM SkillsBuild" },
            { img: "assets/images/Excel.jpeg", title: "MS Excel ", issuer: "Microsoft - Dec 2026" },
            { img: "assets/images/Oracle.jpeg", title: "Oracle Cloud Infrastructure 2025 AI Foundations Associate", issuer: "Oracle - Mar 2025" },
            { img: "assets/images/Full stack.jpeg", title: "Full Stack Web Development (Python/Django)", issuer: "Ocean Academy - Nov 2024–Apr 2025" },
            { img: "assets/images/Mobile application.webp", title: "Android App Development for Beginners", issuer: "Simplilearn - July 2026" },
            { img: "assets/images/internship frotned.webp", title: "Front End Design Internship", issuer: "Ocean Academy - Dec 2024" },
            { img: "assets/images/dat analyst workshop.webp", title: "Data Analytics with AI Masterclass", issuer: "Ocean Academy - Sep 2026 " },
            { img: "assets/images/Type_writing_1.jpg.jpeg", title: "Junior Grade Typewriting – English", issuer: "Government of Tamil Nadu - Feb 2025" },
            { img: "assets/images/Trone_Workshop_1.jpg.jpeg", title: "Build & Fly Your Own Drone Workshop", issuer: "Puducherry Technological University - Feb 2023" },
            { img: "assets/images/the joy of python.webp", title: "The Joy of Computing using Python", issuer: "NPTEL / IIT Madras - Jan–Apr 2026" },
            { img: "assets/images/Video editing webinor.png", title: "Video Editing Webinar", issuer: "Brandmonk Academy - May 2026" }
        ];

        // Firebase handles all reviews now.


        // --- MAIN SCRIPT ---
        document.addEventListener('DOMContentLoaded', () => {
            AOS.init({
                duration: 800,
                once: true,
                offset: 30
            });

            // After AOS sets inline transform:'none' on animated elements,
            // remove it from achievement cards so CSS :hover can work freely
            document.addEventListener('aos:in', ({ detail }) => {
                if (detail && detail.classList && detail.classList.contains('achievement-card')) {
                    setTimeout(() => { detail.style.removeProperty('transform'); }, 50);
                }
            });
            // Also strip after the global safety-net fallback fires (2.5s)
            setTimeout(() => {
                document.querySelectorAll('.achievement-card').forEach(el => {
                    el.style.removeProperty('transform');
                });
            }, 3000);

            // handlePreloader();
            initializeTypedJs();
            initializeParticlesJs();
            initializeMagneticButtons();
            setupNavbar();
            setupScrollToTop();
            setupContactForm();
            // Removed updateGitHubStats() to enforce the hardcoded numbers (60, 10, 2)
            startCounterAnimation();

            // --- Dynamic Content Generation ---
            generateTimeline();
            generateSkillsGrid();        // Replaced marquee with static grid
            generateFeaturedProjects(); // RESTORED STATIC CALL
            generateFeaturedCertificates();
            generateAllCertificates();
            // fetchGitHubRepos(); REMOVED IN FAVOR OF loadMoreProjects() ON CLICK

            initCyberEye();
            // generateClientReviews() is now handled by the Firebase module script at the bottom

            // Start 3D Tilt
            setTimeout(initTiltEffect, 1000); // Delay to ensure elements are generated
        });

        // --- FEATURE IMPLEMENTATIONS ---



        function openAchCert(src) {
            const modal = document.getElementById('achCertModal');
            document.getElementById('achCertImg').src = src;
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
        function closeAchCert() {
            document.getElementById('achCertModal').style.display = 'none';
            document.body.style.overflow = '';
        }

        // Real-time client reviews logic has been moved to the Firebase module script below.

        function initializeTypedJs() {
            new Typed('#typed', {
                // These are your strings, matching the new design
                strings: ['AI & Data Science Student', 'Aspiring Data Analyst 📊', 'Python Programmer', 'Creative Problem Solver'],
                typeSpeed: 50, backSpeed: 30, loop: true
            });
        }

        function initializeParticlesJs() {
            tsParticles.load("particles-js", {
                background: { color: { value: "transparent" } },
                fpsLimit: 60,
                particles: {
                    number: { value: 30, density: { enable: true, area: 800 } },
                    color: { value: "#00a6ff" },
                    shape: { type: "circle" },
                    opacity: { value: 0.45, random: false },
                    size: { value: 3, random: true },
                    links: {
                        enable: true,
                        distance: 150,
                        color: "#00a6ff",
                        opacity: 0.3,
                        width: 1
                    },
                    move: {
                        enable: true,
                        speed: 1.5,
                        direction: "none",
                        random: false,
                        straight: false,
                        outModes: { default: "out" }
                    }
                },
                interactivity: {
                    events: {
                        onHover: { enable: true, mode: "grab" },
                        onClick: { enable: true, mode: "push" },
                        resize: true
                    },
                    modes: {
                        grab: { distance: 140, links: { opacity: 0.6 } },
                        push: { quantity: 3 }
                    }
                },
                detectRetina: true
            });
        }

        function initializeMagneticButtons() {
            // This targets all buttons with 'magnetic-btn' class, including the new one
            const magnets = document.querySelectorAll('.magnetic-btn');
            magnets.forEach(magnet => {
                magnet.addEventListener('mousemove', function (e) {
                    const rect = this.getBoundingClientRect();
                    const x = e.clientX - (rect.left + rect.width / 2);
                    const y = e.clientY - (rect.top + rect.height / 2);
                    this.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
                });
                magnet.addEventListener('mouseleave', function () {
                    this.style.transform = 'translate(0, 0)';
                });
            });
        }

        function showToast(message, type = 'success') {
            const toast = document.getElementById('toast');
            toast.textContent = message;
            toast.className = ``; // Clear existing classes
            toast.classList.add(type, 'show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }

        function setupNavbar() {
            const nav = document.querySelector('nav');
            const navLinks = document.querySelectorAll('.menu a');
            const navToggle = document.getElementById('navToggle');
            const navMenu = document.getElementById('navMenu');
            const themeToggle = document.getElementById('theme-toggle');
            const body = document.body;

            // Active link highlighting
            window.addEventListener('scroll', () => {
                let fromTop = window.scrollY + nav.offsetHeight + 50;
                navLinks.forEach(link => {
                    let section = document.querySelector(link.getAttribute('href'));
                    if (section && section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            });

            // Mobile nav toggle
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('show');
                navToggle.classList.toggle('open');
            });
            navLinks.forEach(link => link.addEventListener('click', () => {
                if (navMenu.classList.contains('show')) {
                    navMenu.classList.remove('show');
                    navToggle.classList.remove('open');
                }
            }));

            // Theme switcher
            const currentTheme = localStorage.getItem('theme');
            if (currentTheme === 'light') {
                body.classList.add('light-mode');
                themeToggle.checked = true;
            }
            themeToggle.addEventListener('change', () => {
                body.classList.toggle('light-mode');
                localStorage.setItem('theme', body.classList.contains('light-mode') ? 'light' : 'dark');
            });
        }

        function setupScrollToTop() {
            const scrollTopBtn = document.getElementById("scrollTopBtn");
            window.onscroll = () => scrollTopBtn.style.display = (document.documentElement.scrollTop > 300) ? "flex" : "none";
            scrollTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: 'smooth' }));
        }

        function setupContactForm() {
            const contactForm = document.getElementById('contact-form');
            if (!contactForm) return;

            contactForm.addEventListener('submit', async function (e) {
                e.preventDefault();

                const btn = contactForm.querySelector('button[type="submit"]');
                const originalText = btn.innerHTML;
                btn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
                btn.disabled = true;

                const name = contactForm.querySelector('input[name="name"]').value.trim();
                const email = contactForm.querySelector('input[name="email"]').value.trim();
                const message = contactForm.querySelector('textarea[name="message"]').value.trim();

                try {
                    const response = await fetch('https://formsubmit.co/ajax/mohasiransari2407@gmail.com', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json'
                        },
                        body: JSON.stringify({
                            name: name,
                            email: email,
                            message: message,
                            _subject: `New Portfolio Message from ${name}`,
                            _replyto: email,
                            _captcha: 'false'
                        })
                    });

                    const result = await response.json();
                    if (response.ok && (result.success === 'true' || result.success === true)) {
                        showToast('Message sent successfully!', 'success');
                        contactForm.reset();
                    } else {
                        showToast(result.message || 'Failed to send message. Please try again.', 'error');
                    }
                } catch (error) {
                    console.error('Contact Form Error:', error);
                    showToast('Network error. Please try again.', 'error');
                } finally {
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                }
            });
        }



        function startCounterAnimation() {
            const counters = document.querySelectorAll('.counter');
            const speed = 200;

            const observer = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const counter = entry.target;
                        const updateCount = () => {
                            const target = +counter.getAttribute('data-target');
                            const count = +counter.innerText;
                            const inc = Math.max(target / speed, 1); // Ensure increment is at least 1

                            if (count < target) {
                                counter.innerText = Math.ceil(count + inc);
                                setTimeout(updateCount, 15);
                            } else {
                                counter.innerText = target;
                            }
                        };
                        updateCount();
                        observer.unobserve(counter);
                    }
                });
            }, { threshold: 0.5 });
            counters.forEach(counter => observer.observe(counter));
        }

        // --- DYNAMIC CONTENT GENERATION FUNCTIONS ---

        function generateTimeline() {
            const container = document.getElementById('timeline-container');
            if (!container) return;
            container.innerHTML = '';
            timelineData.forEach((item, index) => {
                const side = index % 2 === 0 ? 'left' : 'right';
                const isEducation = item.type === 'education';
                const icon = isEducation ? 'fas fa-graduation-cap' : 'fas fa-briefcase';
                const typeLabel = isEducation ? 'Education' : 'Experience';
                const aosDir = side === 'left' ? 'fade-right' : 'fade-left';

                const el = document.createElement('div');
                el.className = `tl-item ${side}`;
                el.setAttribute('data-aos', aosDir);
                el.setAttribute('data-aos-delay', String(index * 80));
                el.innerHTML = `
                    <div class="tl-connector"></div>
                    <div class="tl-card">
                        <div class="tl-header">
                            <div class="tl-icon"><i class="${icon}"></i></div>
                            <div>
                                <div class="tl-title">${item.title}</div>
                                <span class="tl-badge">${typeLabel} &bull; ${item.date}</span>
                            </div>
                        </div>
                        <div style="font-size:0.78rem;color:var(--primary-color);font-weight:600;margin-bottom:0.5rem;opacity:0.8;">
                            <i class="fas fa-map-marker-alt" style="margin-right:4px;"></i>${item.institution}
                        </div>
                        <p class="tl-desc">${item.description}</p>
                    </div>`;
                container.appendChild(el);
            });
        }

        // === FUTURISTIC SKILLS GRID WITH FILTER TABS ===
        function generateSkillsGrid() {
            const container = document.getElementById('skills-static-grid');
            if (!container) return;

            // Build filter bar
            const filterBar = document.createElement('div');
            filterBar.className = 'skill-filter-bar';
            filterBar.setAttribute('role', 'tablist');

            // "All" button
            const allBtn = document.createElement('button');
            allBtn.className = 'skill-filter-btn active';
            allBtn.dataset.filter = 'all';
            allBtn.style.setProperty('--btn-color', '#00a6ff');
            allBtn.innerHTML = '<i class="fas fa-th"></i><span>All</span>';
            filterBar.appendChild(allBtn);

            // Category buttons
            skillCategories.forEach(cat => {
                const btn = document.createElement('button');
                btn.className = 'skill-filter-btn';
                btn.dataset.filter = cat.label;
                btn.style.setProperty('--btn-color', cat.color);
                btn.innerHTML = `<i class="${cat.icon}"></i><span>${cat.label}</span>`;
                filterBar.appendChild(btn);
            });

            // Build cards grid
            const grid = document.createElement('div');
            grid.className = 'skills-card-grid';

            let cardIndex = 0;
            skillCategories.forEach(cat => {
                cat.skills.forEach(skill => {
                    const card = document.createElement('div');
                    card.className = 'sk-card';
                    card.dataset.category = cat.label;
                    card.style.setProperty('--sk-color', cat.color);
                    card.style.animationDelay = `${cardIndex * 35}ms`;
                    const hasIcon = skill.icon || skill.faIcon;
                    const iconHtml = hasIcon
                        ? `<i class="${hasIcon}" style="font-size:2.1rem;color:var(--sk-color,var(--primary-color));position:relative;z-index:1;filter:drop-shadow(0 2px 6px rgba(0,0,0,0.4));transition:transform 0.3s ease,filter 0.3s ease;"></i>`
                        : `<img src="${skill.logo}" alt="${skill.title}" loading="lazy" class="${skill.filterClass || ''}">`;
                    card.innerHTML = `
                        ${iconHtml}
                        <span class="sk-name">${skill.title}</span>
                        <span class="sk-dot"></span>`;
                    grid.appendChild(card);
                    cardIndex++;
                });
            });

            container.innerHTML = '';
            container.appendChild(filterBar);
            container.appendChild(grid);

            // Filter logic
            filterBar.addEventListener('click', e => {
                const btn = e.target.closest('.skill-filter-btn');
                if (!btn) return;
                filterBar.querySelectorAll('.skill-filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.dataset.filter;
                grid.querySelectorAll('.sk-card').forEach((card, i) => {
                    if (filter === 'all' || card.dataset.category === filter) {
                        card.classList.remove('sk-hidden');
                        card.style.animationDelay = `${i * 30}ms`;
                        card.style.animation = 'none';
                        requestAnimationFrame(() => { card.style.animation = ''; });
                    } else {
                        card.classList.add('sk-hidden');
                    }
                });
            });
        }


        function createProjectCard(project) {
            const card = document.createElement('div');
            card.className = 'project-card';
            card.setAttribute('data-aos', 'fade-up');

            const iconClass = project.buttonText.toLowerCase().includes('github')
                ? 'fab fa-github'
                : 'fas fa-external-link-alt';

            card.innerHTML = `
                <div class="project-img-wrapper">
                    <img src="${project.image}" alt="${project.title}" loading="lazy">
                </div>
                <div class="project-content-new">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                </div>
                <div class="overlay">
                    <a href="${project.link}" target="_blank" class="btn-project-link btn-github">
                        <i class="${iconClass}"></i> ${project.buttonText}
                    </a>
                </div>`;
            return card;
        }

        // === UPDATED FUNCTION TO GENERATE GRAND IMAGE CARDS ===
        function generateFeaturedProjects() {
            const grid = document.getElementById('featured-projects-grid');
            if (!grid) return;

            grid.innerHTML = '';

            featuredProjectsData.slice(0, 3).forEach(project => {
                grid.appendChild(createProjectCard(project));
            });
        }

        function createCertCard(cert, index) {
            const card = document.createElement('div');
            card.className = 'cert-card';
            card.setAttribute('data-aos', 'fade-up');
            card.setAttribute('onclick', `openCertLightbox(${index})`);

            // Deterministic high-tech hash based on certificate title
            const hash = [...cert.title].reduce((acc, char) => (acc * 31 + char.charCodeAt(0)) & 0xFFFFFFFF, 0)
                .toString(16).toUpperCase().substring(0, 8).padStart(8, '0');

            card.innerHTML = `
                <div class="cert-scanline"></div>
                <div class="cert-corners">
                    <div class="corner top-left"></div>
                    <div class="corner top-right"></div>
                    <div class="corner bottom-left"></div>
                    <div class="corner bottom-right"></div>
                </div>
                <div class="cert-badge">
                    <i class="fas fa-shield-alt"></i>
                    <span>Verified</span>
                </div>
                <div class="cert-img-container">
                    <img src="${cert.img}" alt="${cert.title}" loading="lazy" />
                    <div class="cert-img-overlay">
                        <span class="cert-view-txt"><i class="fas fa-fingerprint"></i> SECURE VIEW</span>
                    </div>
                </div>
                <div class="cert-info">
                    <div class="cert-hash">SECURE ID: LM-${hash}</div>
                    <h3>${cert.title}</h3>
                    <div class="cert-meta">
                        <p class="issuer"><i class="fas fa-university"></i> ${cert.issuer}</p>
                        <span class="cert-status-chip">ACTIVE</span>
                    </div>
                </div>`;
            return card;
        }

        function generateFeaturedCertificates() {
            const grid = document.getElementById('featured-certs-grid');
            if (!grid) return;
            grid.innerHTML = '';
            allCertificatesData.slice(0, 4).forEach((cert, index) => {
                grid.appendChild(createCertCard(cert, index));
            });
        }

        function generateAllCertificates() {
            // Keep as fallback helper
        }
        // --- EYE TRACKING LOGIC ---
        function initCyberEye() {
            const eyeContainer = document.querySelector('.cyber-eye-container');
            const pupil = document.querySelector('.eye-pupil');
            const eyeMain = document.querySelector('.eye-main');

            if (!eyeContainer || !pupil || !eyeMain) return;

            // Only track mouse when inside the certificates section
            const certSection = document.getElementById('certifications');

            document.addEventListener('mousemove', (e) => {
                // Get the position of the eye relative to the viewport
                const eyeRect = eyeMain.getBoundingClientRect();
                const eyeCenterX = eyeRect.left + eyeRect.width / 2;
                const eyeCenterY = eyeRect.top + eyeRect.height / 2;

                // Mouse position
                const mouseX = e.clientX;
                const mouseY = e.clientY;

                // Calculate angle and distance
                const angle = Math.atan2(mouseY - eyeCenterY, mouseX - eyeCenterX);
                const distance = Math.min(eyeMain.offsetWidth / 4, Math.hypot(mouseX - eyeCenterX, mouseY - eyeCenterY));

                // Calculate pupil position
                const pupilX = Math.cos(angle) * distance;
                const pupilY = Math.sin(angle) * distance;

                // Apply style
                pupil.style.transform = `translate(calc(-50% + ${pupilX}px), calc(-50% + ${pupilY}px))`;
            });
        }

        // --- "VIEW ALL" AND MODAL/LIGHTBOX LOGIC ---



        // --- VIEW ALL SKILLS LOGIC ---
        function showAllSkills() {
            const viewSection = document.getElementById("view-skills");
            const buttonContainer = document.querySelector('a[onclick="showAllSkills()"]').parentElement;

            // Populate grid
            const grid = document.getElementById('allSkillsGrid');
            if (grid) {
                grid.innerHTML = skillData.map(skill => `
                        <div class="skill-pill" style="width: auto; justify-content: center;">
                            <img src="${skill.logo}" class="${skill.filterClass}" alt="${skill.title}" loading="lazy">
                            <span class="skill-name">${skill.title}</span>
                            ${skill.badge ? `<span class="skill-badge">${skill.badge}</span>` : ''}
                        </div>
                    `).join('');
            }

            viewSection.style.display = "block";
            if (buttonContainer) { buttonContainer.style.display = 'none'; }
            viewSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }

        function showAllCertificates() {
            const grid = document.getElementById('featured-certs-grid');
            const buttonContainer = document.querySelector('a[onclick="showAllCertificates()"]')?.parentElement;
            if (grid) {
                // Append all remaining certificates seamlessly in the exact same grid
                allCertificatesData.slice(4).forEach((cert, index) => {
                    grid.appendChild(createCertCard(cert, index + 4));
                });
            }
            if (buttonContainer) {
                buttonContainer.style.display = 'none';
            }
        }



        // --- FUTURISTIC 3D TILT EFFECT ---
        function initTiltEffect() {
            // Exclude .cert-card from 3D rotation so they stay perfectly straight as requested!
            const cards = document.querySelectorAll('.project-card');

            cards.forEach(card => {
                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;

                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;

                    const rotateX = ((y - centerY) / centerY) * -10; // Max rotation 10deg
                    const rotateY = ((x - centerX) / centerX) * 10;

                    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
                });

                card.addEventListener('mouseleave', () => {
                    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
                });
            });
        }


        function closeModal() {
            const modal = document.getElementById('projectModal');
            modal.classList.remove('show');
            modal.querySelectorAll('video').forEach(video => { video.pause(); video.currentTime = 0; });
        }

        // --- CERTIFICATE LIGHTBOX ---
        let currentImageIndex = 0;

        function openCertLightbox(index) {
            currentImageIndex = index;
            document.getElementById("cert-lightbox").style.display = "flex";
            document.body.style.overflow = "hidden"; // Lock background scroll
            updateLightbox(true);
        }
        function closeCertLightbox() {
            document.getElementById("cert-lightbox").style.display = "none";
            document.body.style.overflow = ""; // Restore background scroll
        }
        function changeCertSlide(direction) {
            currentImageIndex = (currentImageIndex + direction + allCertificatesData.length) % allCertificatesData.length;
            updateLightbox(true);
        }
        function updateLightbox(animated = false) {
            const img = document.getElementById("lightboxImage");
            const frame = document.querySelector(".lightbox-frame");
            const titleEl = document.getElementById("lightboxTitle");
            const issuerEl = document.getElementById("lightboxIssuer");

            const activeCert = allCertificatesData[currentImageIndex];

            if (titleEl && activeCert) titleEl.textContent = activeCert.title;
            if (issuerEl && activeCert) issuerEl.textContent = activeCert.issuer;

            if (animated && img) {
                img.style.animation = "none";
                if (frame) {
                    frame.style.animation = "none";
                    void frame.offsetWidth; // Trigger reflow
                    frame.style.animation = "zoomInFuturistic 0.5s cubic-bezier(0.165, 0.84, 0.44, 1) forwards";
                }
            }
            if (img && activeCert) img.src = activeCert.img;

            const countEl = document.getElementById("img-count");
            if (countEl) countEl.textContent = `DOCUMENT ${currentImageIndex + 1} OF ${allCertificatesData.length}`;
        }



// --- Extracted Script Component ---

    (function() {
        'use strict';

        var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var isPointerFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        var isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);

        /* =============================================
           1) HOME PROFILE PHOTO — DESKTOP 3D MOUSE TILT
           Tilt applied to profileTiltWrapper's transform.
           Float animation stays on the same element.
           Max tilt: ±9deg.
        ============================================= */
        function initHomeTilt() {
            if (prefersReducedMotion || isTouchDevice || !isPointerFine) return;

            var homeSection = document.getElementById('home');
            var tiltWrapper = document.getElementById('profileTiltWrapper');
            if (!homeSection || !tiltWrapper) return;

            var rafId = null;
            var targetRX = 0, targetRY = 0;
            var currentRX = 0, currentRY = 0;
            var isOver = false;

            function lerp(a, b, t) { return a + (b - a) * t; }

            function tick() {
                rafId = null;
                currentRX = lerp(currentRX, targetRX, 0.1);
                currentRY = lerp(currentRY, targetRY, 0.1);

                // Apply tilt via perspective wrapper — float animation is also on this element
                // We compose: existing translateY from float anim is on the CSS keyframe;
                // we apply rotateX/Y via inline style transform WITHOUT overriding the float.
                // Strategy: apply perspective + rotate to the wrapper; float keyframe is also on wrapper.
                // We must avoid fighting the keyframe — use a separate translateZ trick.
                tiltWrapper.style.transform = 'perspective(900px) rotateX(' + currentRX.toFixed(3) + 'deg) rotateY(' + currentRY.toFixed(3) + 'deg)';

                var stillMoving = Math.abs(currentRX - targetRX) > 0.01 || Math.abs(currentRY - targetRY) > 0.01;
                if (stillMoving || isOver) {
                    rafId = requestAnimationFrame(tick);
                }
            }

            function onMouseMove(e) {
                var rect = homeSection.getBoundingClientRect();
                var cx = rect.left + rect.width / 2;
                var cy = rect.top + rect.height / 2;
                var dx = (e.clientX - cx) / (rect.width / 2);
                var dy = (e.clientY - cy) / (rect.height / 2);

                // Max 9deg each axis
                targetRY = dx * 9;
                targetRX = -dy * 7;

                if (!rafId) rafId = requestAnimationFrame(tick);
            }

            function onMouseLeave() {
                isOver = false;
                targetRX = 0;
                targetRY = 0;
                if (!rafId) rafId = requestAnimationFrame(tick);
            }

            function onMouseEnter() {
                isOver = true;
            }

            homeSection.addEventListener('mousemove', onMouseMove, { passive: true });
            homeSection.addEventListener('mouseleave', onMouseLeave, { passive: true });
            homeSection.addEventListener('mouseenter', onMouseEnter, { passive: true });
        }

        /* =============================================
           2) ABOUT IMAGE — SCROLL-DRIVEN 3D REVEAL
           On scroll into view: rotateY 18deg -> 0deg + fade in
           Uses IntersectionObserver.
        ============================================= */
        function initAboutScrollReveal() {
            var innerEl = document.getElementById('aboutImgInner');
            if (!innerEl) return;

            if (prefersReducedMotion) {
                innerEl.classList.remove('scroll-reveal-init');
                innerEl.classList.add('scroll-revealed');
                return;
            }

            var revealed = false;
            var observer = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting && !revealed) {
                        revealed = true;
                        innerEl.classList.remove('scroll-reveal-init');
                        innerEl.classList.add('scroll-revealed');
                        observer.disconnect();
                    }
                });
            }, { threshold: 0.25 });

            observer.observe(innerEl);
        }

        /* =============================================
           3) ABOUT IMAGE — DESKTOP MOUSE TILT
           Tied to cursor relative to image itself.
           Max tilt: ±7deg. CSS transition handles lerp.
        ============================================= */
        function initAboutTilt() {
            if (prefersReducedMotion || isTouchDevice || !isPointerFine) return;

            var wrapper = document.getElementById('aboutImgWrapper');
            var innerEl = document.getElementById('aboutImgInner');
            if (!wrapper || !innerEl) return;

            var rafId = null;
            var targetRX = 0, targetRY = 0;
            var currentRX = 0, currentRY = 0;

            function lerp(a, b, t) { return a + (b - a) * t; }

            function tick() {
                rafId = null;
                currentRX = lerp(currentRX, targetRX, 0.12);
                currentRY = lerp(currentRY, targetRY, 0.12);

                innerEl.style.transform = 'rotateX(' + currentRX.toFixed(3) + 'deg) rotateY(' + currentRY.toFixed(3) + 'deg)';

                var stillMoving = Math.abs(currentRX - targetRX) > 0.02 || Math.abs(currentRY - targetRY) > 0.02;
                if (stillMoving) rafId = requestAnimationFrame(tick);
            }

            wrapper.addEventListener('mousemove', function(e) {
                var rect = wrapper.getBoundingClientRect();
                var cx = rect.left + rect.width / 2;
                var cy = rect.top + rect.height / 2;
                var dx = (e.clientX - cx) / (rect.width / 2);
                var dy = (e.clientY - cy) / (rect.height / 2);

                // Clamp to -1..1
                dx = Math.max(-1, Math.min(1, dx));
                dy = Math.max(-1, Math.min(1, dy));

                targetRY = dx * 7;
                targetRX = -dy * 5;

                if (!rafId) rafId = requestAnimationFrame(tick);
            }, { passive: true });

            wrapper.addEventListener('mouseleave', function() {
                targetRX = 0;
                targetRY = 0;
                if (!rafId) rafId = requestAnimationFrame(tick);
            }, { passive: true });
        }

        /* Boot everything after DOM ready */
        function boot() {
            initHomeTilt();
            initAboutScrollReveal();
            initAboutTilt();
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', boot);
        } else {
            boot();
        }
    })();


// --- Extracted Script Component ---

        // HARD SAFETY NET: no matter what happens with scripts, audio, or network,
        // force-remove the intro overlay after 4 seconds maximum so the site is
        // never permanently stuck behind it.
        setTimeout(function () {
            const overlay = document.getElementById('logo-animation-overlay');
            if (overlay && overlay.style.display !== 'none') {
                overlay.style.display = 'none';
            }
            const headerLogoImg = document.querySelector('.logo img');
            if (headerLogoImg) headerLogoImg.style.opacity = '1';
        }, 4000);

        document.addEventListener('DOMContentLoaded', function () {
            // Check if intro has already played dynamically
            if (sessionStorage.getItem('introPlayed')) {
                const overlay = document.getElementById('logo-animation-overlay');
                const headerLogoImg = document.querySelector('.logo img');
                if (overlay) overlay.style.display = 'none';
                if (headerLogoImg) headerLogoImg.style.opacity = '1';
                return; // Skip animation
            }
            sessionStorage.setItem('introPlayed', 'true');
            window.scrollTo(0, 0);

            const txtL = document.getElementById('txtL');
            const txtM = document.getElementById('txtM');
            const arcBlue = document.getElementById('arcBlue');
            const arcWhite = document.getElementById('arcWhite');
            const logoBox = document.getElementById('logoBox');
            const overlay = document.getElementById('logo-animation-overlay');

            setTimeout(() => {
                txtL.classList.add('anim-l');
            }, 100);

            setTimeout(() => {
                txtM.classList.add('anim-m');
            }, 300);

            setTimeout(() => {
                arcBlue.classList.add('anim-arc');
            }, 500);

            setTimeout(() => {
                arcWhite.classList.add('anim-arc');
            }, 700);


            setTimeout(() => {

                logoBox.classList.add('anim-flash');


                const headerLogoImg = document.getElementById('headerLogoImg');

                if (headerLogoImg && logoBox && overlay) {
                    overlay.style.backgroundColor = 'transparent';

                    // Lower particles z-index to background
                    const particles = document.getElementById('particles-js');
                    if (particles) particles.style.zIndex = '-1';

                    const startRect = logoBox.getBoundingClientRect();
                    const endRect = headerLogoImg.getBoundingClientRect();

                    const startX = startRect.left + startRect.width / 2;
                    const startY = startRect.top + startRect.height / 2;

                    const endX = endRect.left + endRect.width / 2;
                    const endY = endRect.top + endRect.height / 2;

                    const moveX = endX - startX;
                    const moveY = endY - startY;

                    const scaleFactor = endRect.height / 450;

                    logoBox.style.transform = `translate(${moveX}px, ${moveY}px) scale(${scaleFactor})`;

                    setTimeout(() => {
                        overlay.style.opacity = '0';
                        overlay.style.visibility = 'hidden';
                        headerLogoImg.style.opacity = '1';
                    }, 500);

                } else {
                    overlay.classList.add('overlay-fade-out');
                    const particles = document.getElementById('particles-js');
                    if (particles) particles.style.zIndex = '-1';
                }
            }, 1200);



        });


// --- Extracted Script Component ---




        function showToast(message, type = "error") {
            const toast = document.createElement("div");
            toast.innerText = message;

            toast.style.position = "fixed";
            toast.style.bottom = "20px";
            toast.style.right = "20px";
            toast.style.padding = "10px 18px";
            toast.style.background = type === "error" ? "#ff3d3d" : "#333";
            toast.style.color = "#fff";
            toast.style.borderRadius = "6px";
            toast.style.fontSize = "14px";
            toast.style.zIndex = "99999";
            toast.style.boxShadow = "0 0 10px rgba(0,0,0,0.4)";
            toast.style.animation = "fadein 0.3s";

            document.body.appendChild(toast);

            setTimeout(() => {
                toast.remove();
            }, 2000);
        }

        function killEvent(e) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }

        document.addEventListener("contextmenu", e => {
            killEvent(e);
            showToast("🔒 Right Click Disabled");
        });

        document.addEventListener("keydown", e => {

            if (e.key === "F12") {
                killEvent(e);
                showToast("⚠️ Developer Tools Disabled");
            }

            if (e.ctrlKey && e.key.toLowerCase() === "u") {
                killEvent(e);
                showToast("🚫 View Source Disabled");
            }

            if (e.ctrlKey && e.shiftKey && ["i", "j", "c"].includes(e.key.toLowerCase())) {
                killEvent(e);
                showToast("🛑 Inspect Blocked");
            }

            if (e.ctrlKey && e.key.toLowerCase() === "s") {
                killEvent(e);
                showToast("💾 Save Disabled");
            }

            if (e.ctrlKey && e.key.toLowerCase() === "p") {
                killEvent(e);
                showToast("🖨️ Print Disabled");
            }

            if (e.ctrlKey && e.key.toLowerCase() === "a") {
                killEvent(e);
                showToast("📛 Selection Disabled");
            }

            if (e.key === "PrintScreen") {
                killEvent(e);
                showToast("📷 Screenshot Disabled");
                navigator.clipboard.writeText(''); // Clear clipboard immediately
                document.body.style.display = 'none'; // Blink body
                setTimeout(() => document.body.style.display = 'block', 100);
            }
        });

        // Additional handling for PrintScreen release
        document.addEventListener("keyup", e => {
            if (e.key === "PrintScreen") {
                navigator.clipboard.writeText('');
                showToast("📷 Screenshot Disabled");
            }
        });

        document.addEventListener("dragstart", e => killEvent(e));

        // Orbit Icons Click & Interaction Handler
        document.addEventListener("DOMContentLoaded", () => {
            const skillDetails = {
                "fa-python": "🐍 Python — Data Science, AI & Machine Learning",
                "fa-java": "☕ Java — Core OOP & Software Development",
                "fa-html5": "🌐 HTML5 — Modern Web Architecture",
                "fa-css3-alt": "🎨 CSS3 — Dynamic Styling & Glassmorphism UI",
                "fa-js": "⚡ JavaScript — Interactive ES6+ Web Logic",
                "fa-file-excel": "📊 Microsoft Excel — Data Analysis & Spreadsheet Management",
                "fa-php": "🐘 PHP — Server-Side Web Development",
                "fa-chart-bar": "📈 Power BI — Data Visualization & Business Analytics",
                "fa-git-alt": "🔀 Git & GitHub — Version Control & DevOps"
            };

            const orbitIcons = document.querySelectorAll(".orbit-icon");
            orbitIcons.forEach(icon => {
                icon.addEventListener("click", (e) => {
                    e.stopPropagation();
                    let matchedSkill = "🚀 Tech Skill";
                    for (const [key, text] of Object.entries(skillDetails)) {
                        if (icon.querySelector(`.${key}`)) {
                            matchedSkill = text;
                            break;
                        }
                    }
                    showToast(matchedSkill);

                    // Pulse effect on click
                    icon.style.transform = "scale(1.5)";
                    setTimeout(() => {
                        icon.style.transform = "";
                    }, 300);

                    // Smooth scroll to skills section if available
                    const skillsSection = document.getElementById("skills");
                    if (skillsSection) {
                        skillsSection.scrollIntoView({ behavior: "smooth" });
                    }
                });
            });
        });
