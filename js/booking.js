
        // Initialize AOS
        AOS.init({
            duration: 800,
            easing: 'ease-out',
            once: true
        });
        
        // Vue.js Booking App
        const { createApp } = Vue;
        
        createApp({
            data() {
                return {
                    form: {
                        name: '',
                        phone: '',
                        email: '',
                        service: '',
                        date: '',
                        time: '',
                        notes: ''
                    },
                    errors: {
                        name: false,
                        phone: false,
                        service: false,
                        date: false,
                        time: false
                    },
                    isLoading: false,
                    showSuccess: false
                };
            },
            mounted() {
                // Set minimum date to today
                const today = new Date().toISOString().split('T')[0];
                document.querySelector('input[type="date"]').min = today;
            },
            methods: {
                clearError(field) {
                    this.errors[field] = false;
                },
                validateForm() {
                    let isValid = true;
                    
                    if (!this.form.name.trim()) {
                        this.errors.name = true;
                        isValid = false;
                    }
                    
                    if (!this.form.phone.trim() || this.form.phone.length < 8) {
                        this.errors.phone = true;
                        isValid = false;
                    }
                    
                    if (!this.form.service) {
                        this.errors.service = true;
                        isValid = false;
                    }
                    
                    if (!this.form.date) {
                        this.errors.date = true;
                        isValid = false;
                    }
                    
                    if (!this.form.time) {
                        this.errors.time = true;
                        isValid = false;
                    }
                    
                    return isValid;
                },
                submitForm() {
                    if (!this.validateForm()) {
                        // Scroll to first error
                        const firstError = document.querySelector('.form-control.error, .form-select.error');
                        if (firstError) {
                            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }
                        return;
                    }
                    
                    this.isLoading = true;
                    
                    // Simulate API call
                    setTimeout(() => {
                        this.isLoading = false;
                        this.showSuccess = true;
                        
                        // Reset form
                        this.form = {
                            name: '',
                            phone: '',
                            email: '',
                            service: '',
                            date: '',
                            time: '',
                            notes: ''
                        };
                    }, 1500);
                },
                closeSuccess() {
                    this.showSuccess = false;
                }
            }
        }).mount('#booking-app');
        
        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('sticky');
            } else {
                navbar.classList.remove('sticky');
            }
            
            // Scroll progress
            const scrollProgress = document.getElementById('scrollProgress');
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            scrollProgress.style.width = scrollPercent + '%';
        });
        
        // Hide loader
        window.addEventListener('load', () => {
            setTimeout(() => {
                document.getElementById('loader').classList.add('hidden');
            }, 500);
        });
        
        // GSAP Hero Animation
        window.addEventListener('load', () => {
            gsap.from('.hero h1', {
                opacity: 0,
                y: 30,
                duration: 1,
                ease: 'power3.out'
            });
            
            gsap.from('.hero p', {
                opacity: 0,
                y: 20,
                duration: 1,
                delay: 0.3,
                ease: 'power3.out'
            });
        });
    