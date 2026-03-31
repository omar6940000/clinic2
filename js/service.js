
        const { createApp } = Vue;
        
        createApp({
            data() {
                return {
                    isModalOpen: false,
                    selectedService: {},
                    activeFilter: 'all',
                    services: [
                        {
                            id: 1,
                            title: 'Teeth Cleaning',
                            icon: 'fas fa-toothbrush',
                            shortDesc: 'Professional cleaning to remove plaque and tartar buildup for optimal oral health.',
                            fullDesc: 'Our professional teeth cleaning service involves a thorough examination of your oral health, followed by gentle yet effective removal of plaque, tartar, and surface stains. Our hygienists use advanced tools to ensure your teeth are left feeling fresh and clean.',
                            category: 'general',
                            duration: '45-60 mins',
                            recovery: 'Immediate',
                            benefits: [
                                'Prevents gum disease',
                                'Removes surface stains',
                                'Fresh breath',
                                'Early cavity detection'
                            ]
                        },
                        {
                            id: 2,
                            title: 'Teeth Whitening',
                            icon: 'fas fa-sun',
                            shortDesc: 'Advanced whitening treatments for a brighter, more confident smile.',
                            fullDesc: 'Transform your smile with our professional teeth whitening services. We use safe, effective whitening agents that can lighten your teeth by several shades in just one visit. The procedure is quick, comfortable, and delivers long-lasting results.',
                            category: 'cosmetic',
                            duration: '60-90 mins',
                            recovery: 'Immediate',
                            benefits: [
                                'Dramatically whiter teeth',
                                'Boosts confidence',
                                'Long-lasting results',
                                'Safe and effective'
                            ]
                        },
                        {
                            id: 3,
                            title: 'Dental Implants',
                            icon: 'fas fa-plus-circle',
                            shortDesc: 'Permanent tooth replacement solutions that look and feel natural.',
                            fullDesc: 'Dental implants are the gold standard for replacing missing teeth. Our skilled surgeons place titanium posts into your jawbone, which fuse with the bone to create a strong foundation for custom-made crowns. The result is a permanent, natural-looking solution that restores full function.',
                            category: 'surgical',
                            duration: 'Multiple visits',
                            recovery: '3-6 months',
                            benefits: [
                                'Permanent solution',
                                'Natural appearance',
                                'Restores full chewing function',
                                'Prevents bone loss'
                            ]
                        },
                        {
                            id: 4,
                            title: 'Orthodontics (Braces)',
                            icon: 'fas fa-braces',
                            shortDesc: 'Straighten your teeth and correct bite issues with modern orthodontic treatments.',
                            fullDesc: 'Our orthodontic treatments help correct misaligned teeth and bite issues. We offer traditional braces as well as clear aligner options to suit your lifestyle. Our orthodontists create personalized treatment plans to achieve the perfect smile you deserve.',
                            category: 'general',
                            duration: '12-24 months',
                            recovery: 'Ongoing adjustments',
                            benefits: [
                                'Straighter teeth',
                                'Improved bite function',
                                'Easier cleaning',
                                'Enhanced smile aesthetics'
                            ]
                        },
                        {
                            id: 5,
                            title: 'Root Canal Treatment',
                            icon: 'fas fa-tooth',
                            shortDesc: 'Save infected teeth with our gentle and effective root canal therapy.',
                            fullDesc: 'Root canal treatment is designed to save infected or severely decayed teeth. Our endodontists carefully remove the infected pulp, clean and disinfect the root canals, and seal them to prevent further infection. The procedure is performed with minimal discomfort using modern anesthesia techniques.',
                            category: 'surgical',
                            duration: '60-90 mins',
                            recovery: '1-3 days',
                            benefits: [
                                'Saves natural tooth',
                                'Relieves pain',
                                'Prevents infection spread',
                                'Avoids extraction'
                            ]
                        },
                        {
                            id: 6,
                            title: 'Cosmetic Dentistry',
                            icon: 'fas fa-sparkles',
                            shortDesc: 'Transform your smile with veneers, bonding, and full smile makeovers.',
                            fullDesc: 'Our cosmetic dentistry services are designed to enhance the appearance of your smile. From porcelain veneers to dental bonding, we offer a range of treatments to correct chips, gaps, misalignments, and discoloration for the perfect smile.',
                            category: 'cosmetic',
                            duration: 'Customized',
                            recovery: 'Varies by procedure',
                            benefits: [
                                'Complete smile transformation',
                                'Natural-looking results',
                                'Boosts self-confidence',
                                'Long-lasting improvements'
                            ]
                        },
                        {
                            id: 7,
                            title: 'Dental Crowns',
                            icon: 'fas fa-crown',
                            shortDesc: 'Restore damaged teeth with durable, natural-looking dental crowns.',
                            fullDesc: 'Dental crowns are custom-made caps that cover and protect damaged or weakened teeth. We use high-quality materials that match your natural tooth color, ensuring both strength and aesthetics. Crowns can restore teeth after root canals, large fillings, or fractures.',
                            category: 'general',
                            duration: '2 visits',
                            recovery: '1-2 days',
                            benefits: [
                                'Protects damaged teeth',
                                'Natural appearance',
                                'Restores chewing function',
                                'Long-lasting solution'
                            ]
                        },
                        {
                            id: 8,
                            title: 'Dental Bridges',
                            icon: 'fas fa-link',
                            shortDesc: 'Replace missing teeth and restore your smile with fixed dental bridges.',
                            fullDesc: 'Dental bridges are fixed prosthetic devices used to replace one or more missing teeth. They are anchored to the adjacent natural teeth or implants, creating a stable, permanent solution that restores both function and aesthetics to your smile.',
                            category: 'surgical',
                            duration: '2-3 visits',
                            recovery: '1-2 weeks',
                            benefits: [
                                'Restores missing teeth',
                                'Maintains face shape',
                                'Improves chewing',
                                'Prevents teeth shifting'
                            ]
                        },
                        {
                            id: 9,
                            title: 'Emergency Dental Care',
                            icon: 'fas fa-ambulance',
                            shortDesc: 'Immediate care for dental emergencies - pain, trauma, or urgent issues.',
                            fullDesc: 'Dental emergencies can happen unexpectedly. Our emergency dental care provides prompt treatment for severe toothaches, broken teeth, knocked-out teeth, abscesses, and other urgent dental issues. We prioritize emergency cases to provide relief when you need it most.',
                            category: 'general',
                            duration: 'As needed',
                            recovery: 'Varies by condition',
                            benefits: [
                                'Immediate pain relief',
                                'Prevents further damage',
                                'Saves teeth when possible',
                                'Peace of mind'
                            ]
                        }
                    ]
                };
            },
            computed: {
                filteredServices() {
                    if (this.activeFilter === 'all') {
                        return this.services;
                    }
                    return this.services.filter(service => service.category === this.activeFilter);
                }
            },
            methods: {
                filterServices(category) {
                    this.activeFilter = category;
                    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
                    event.target.classList.add('active');
                },
                openModal(service) {
                    this.selectedService = service;
                    this.isModalOpen = true;
                    document.body.style.overflow = 'hidden';
                },
                closeModal() {
                    this.isModalOpen = false;
                    document.body.style.overflow = '';
                }
            }
        }).mount('#app');
    




























//  Initialize Libraries


        
        // Loading Animation
        window.addEventListener('load', () => {
            setTimeout(() => {
                document.getElementById('pageLoader').classList.add('hidden');
            }, 500);
        });
        
        // Scroll Progress
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (scrollTop / docHeight) * 100;
            document.getElementById('scrollProgress').style.width = progress + '%';
        });
        
        // Navbar Scroll Effect
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
        
        // Initialize AOS
        AOS.init({
            once: true,
            duration: 800,
            easing: 'ease-out-cubic'
        });
        
        // Initialize Swiper
        new Swiper('.testimonialSwiper', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                },
                992: {
                    slidesPerView: 3,
                }
            }
        });
        
        // GSAP Hero Animation
        gsap.from('.hero-title', {
            opacity: 0,
            y: 30,
            duration: 1,
            delay: 0.3,
            ease: 'power3.out'
        });
        
        gsap.from('.hero-subtitle', {
            opacity: 0,
            y: 30,
            duration: 1,
            delay: 0.5,
            ease: 'power3.out'
        });
    