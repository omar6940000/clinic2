
        // Initialize AOS
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 100
        });

        // Page Loader
        window.addEventListener('load', function() {
            setTimeout(function() {
                document.getElementById('pageLoader').classList.add('hidden');
            }, 800);
        });

        // Scroll Progress Indicator
        window.addEventListener('scroll', function() {
            const scrollProgress = document.getElementById('scroll-progress');
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            scrollProgress.style.width = scrollPercent + '%';
        });

        // Navbar Scroll Effect
        const navbar = document.getElementById('navbar');
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Hero Section Animations
        gsap.to('#heroTitle', {
            opacity: 1,
            y: 0,
            duration: 1,
            delay: 0.5,
            ease: 'power3.out'
        });

        gsap.to('#heroSubtitle', {
            opacity: 1,
            y: 0,
            duration: 1,
            delay: 0.7,
            ease: 'power3.out'
        });

        // Vue.js Form Handling
        const { createApp } = Vue;

        createApp({
            data() {
                return {
                    form: {
                        name: '',
                        phone: '',
                        email: '',
                        service: '',
                        message: ''
                    },
                    errors: {},
                    isSubmitting: false,
                    showSuccess: false
                };
            },
            methods: {
                validateForm() {
                    this.errors = {};
                    
                    if (!this.form.name.trim()) {
                        this.errors.name = 'Please enter your full name';
                    }
                    
                    if (!this.form.phone.trim()) {
                        this.errors.phone = 'Please enter your phone number';
                    } else if (!/^[\d\s\-\+\(\)]{7,}$/.test(this.form.phone)) {
                        this.errors.phone = 'Please enter a valid phone number';
                    }
                    
                    return Object.keys(this.errors).length === 0;
                },
                
                async handleSubmit() {
                    if (!this.validateForm()) {
                        return;
                    }
                    
                    this.isSubmitting = true;
                    
                    // Simulate API call
                    await new Promise(resolve => setTimeout(resolve, 2000));
                    
                    this.isSubmitting = false;
                    this.showSuccess = true;
                    
                    // Auto scroll to success message
                    document.getElementById('contactForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
                    
                    // Reset form
                    this.form = {
                        name: '',
                        phone: '',
                        email: '',
                        service: '',
                        message: ''
                    };
                }
            }
        }).mount('#app');
    