
        // Vue.js for stats counter
        const { createApp } = Vue;
        
        createApp({
            data() {
                return {
                    stats: {
                        patients: 0,
                        experience: 0,
                        doctors: 0
                    },
                    targetStats: {
                        patients: 5000,
                        experience: 15,
                        doctors: 8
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
                        
                        this.stats.patients = Math.floor(this.targetStats.patients * easeProgress);
                        this.stats.experience = Math.floor(this.targetStats.experience * easeProgress);
                        this.stats.doctors = Math.floor(this.targetStats.doctors * easeProgress);
                        
                        if (step >= steps) {
                            clearInterval(timer);
                            this.stats = { ...this.targetStats };
                        }
                    }, interval);
                }
            }
        }).mount('#app');
        
        // Initialize AOS
        AOS.init({
            duration: 800,
            easing: 'ease-out',
            once: true,
            offset: 100
        });
        
        // Initialize Swiper
        const swiper = new Swiper('.testimonialSwiper', {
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
                1024: {
                    slidesPerView: 3,
                }
            }
        });
        
        // Create particles
        function createParticles() {
            const container = document.getElementById('particles');
            const particleCount = 20;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.width = Math.random() * 15 + 5 + 'px';
                particle.style.height = particle.style.width;
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 10 + 's';
                particle.style.animationDuration = Math.random() * 10 + 10 + 's';
                container.appendChild(particle);
            }
        }
        
        // Navbar sticky effect
        window.addEventListener('scroll', function() {
            const navbar = document.getElementById('navbar');
            const scrollProgress = document.getElementById('scrollProgress');
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            
            scrollProgress.style.width = scrollPercent + '%';
            
            if (scrollTop > 50) {
                navbar.classList.add('sticky');
            } else {
                navbar.classList.remove('sticky');
            }
        });
        
        // Mobile menu toggle
        function toggleMobileMenu() {
            const menu = document.getElementById('mobileMenu');
            menu.style.right = menu.style.right === '0px' ? '-100%' : '0px';
        }
        
        // Loading animation
        window.addEventListener('load', function() {
            setTimeout(() => {
                document.getElementById('loader').classList.add('hidden');
            }, 1000);
        });
        
        // GSAP Hero Animation
        window.addEventListener('load', function() {
            gsap.from('.hero-title', {
                opacity: 0,
                y: 30,
                duration: 1,
                ease: 'power3.out',
                delay: 0.5
            });
            
            gsap.from('.hero-subtitle', {
                opacity: 0,
                y: 30,
                duration: 1,
                ease: 'power3.out',
                delay: 0.7
            });
            
            gsap.from('.hero-buttons', {
                opacity: 0,
                y: 30,
                duration: 1,
                ease: 'power3.out',
                delay: 0.9
            });
            
            gsap.from('.hero-image', {
                opacity: 0,
                x: 50,
                duration: 1.2,
                ease: 'power3.out',
                delay: 0.7
            });
        });
        
        // Initialize particles
        createParticles();
    