


     
        // Initialize AOS
        AOS.init({
            once: true,
            duration: 800,
            easing: 'ease-out-cubic'
        });
        
        // Loading Animation
        window.addEventListener('load', function() {
            setTimeout(function() {
                document.getElementById('loader').classList.add('hidden');
            }, 1000);
        });
        
        // Scroll Progress
        window.addEventListener('scroll', function() {
            const scrollProgress = document.getElementById('scrollProgress');
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            scrollProgress.style.width = scrollPercent + '%';
        });
        
        // Navbar Scroll Effect
        window.addEventListener('scroll', function() {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
        
        // Gallery Swiper
        const gallerySwiper = new Swiper('.gallery-swiper', {
            slidesPerView: 1,
            spaceBetween: 20,
            loop: true,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            breakpoints: {
                640: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                },
            },
        });
        
        // GSAP Animations
        gsap.from('.hero-title', {
            opacity: 0,
            y: 30,
            duration: 1,
            delay: 0.5,
            ease: 'power3.out'
        });
        
        gsap.from('.hero-subtitle', {
            opacity: 0,
            y: 20,
            duration: 1,
            delay: 0.7,
            ease: 'power3.out'
        });
    
       



















        const { createApp } = Vue;
        
        createApp({
            data() {
                return {
                    stats: {
                        years: 0,
                        patients: 0,
                        procedures: 0
                    },
                    targets: {
                        years: 15,
                        patients: 5000,
                        procedures: 1000
                    }
                };
            },
            mounted() {
                this.animateStats();
            },
            methods: {
                animateStats() {
                    const duration = 2000;
                    const steps = 60;
                    const interval = duration / steps;
                    
                    let step = 0;
                    
                    const timer = setInterval(() => {
                        step++;
                        const progress = step / steps;
                        const easeProgress = 1 - Math.pow(1 - progress, 3);
                        
                        this.stats.years = Math.floor(this.targets.years * easeProgress);
                        this.stats.patients = Math.floor(this.targets.patients * easeProgress);
                        this.stats.procedures = Math.floor(this.targets.procedures * easeProgress);
                        
                        if (step >= steps) {
                            clearInterval(timer);
                            this.stats.years = this.targets.years;
                            this.stats.patients = this.targets.patients;
                            this.stats.procedures = this.targets.procedures;
                        }
                    }, interval);
                }
            }
        }).mount('#stats-app');
    