class CustomNavbar extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                .nav-link {
                    transition: all 0.2s ease;
                    position: relative;
                }
                
                .nav-link:hover {
                    color: #0ea5e9;
                }
                
                .nav-link.active {
                    color: #0ea5e9;
                }
                
                .nav-link.active::after {
                    content: '';
                    position: absolute;
                    bottom: -4px;
                    left: 0;
                    right: 0;
                    height: 2px;
                    background-color: #0ea5e9;
                    border-radius: 1px;
                }
                
                .mobile-menu {
                    animation: slideDown 0.3s ease-out;
                }
                
                @keyframes slideDown {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                :host {
                    display: block;
                    width: 100%;
                    position: sticky;
                    top: 0;
                    z-index: 40;
                    background: rgba(255, 255, 255, 0.95);
                    backdrop-filter: blur(10px);
                    -webkit-backdrop-filter: blur(10px);
                }
            </style>
            
            <nav class="border-b border-gray-200 bg-white/95 backdrop-blur-sm">
                <div class="container mx-auto px-4 py-4">
                    <div class="flex items-center justify-between">
                        <!-- Logo -->
                        <div class="flex items-center space-x-3">
                            <a href="#" class="flex items-center space-x-2">
                                <div class="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                                    <i data-feather="dollar-sign" class="text-white"></i>
                                </div>
                                <div>
                                    <h1 class="text-xl font-bold text-gray-900">PennyPincher<span class="text-primary-600">Pro</span></h1>
                                    <p class="text-xs text-gray-500">Track smarter, save more</p>
                                </div>
                            </a>
                        </div>
                        
                        <!-- Desktop Navigation -->
                        <div class="hidden md:flex items-center space-x-1">
                            <a href="#dashboard" class="nav-link px-4 py-2 text-gray-700 hover:text-primary-600 font-medium active">
                                <i data-feather="home" class="w-4 h-4 mr-2 inline"></i>
                                Dashboard
                            </a>
                            <a href="#add-transaction" class="nav-link px-4 py-2 text-gray-700 hover:text-primary-600 font-medium">
                                <i data-feather="plus-circle" class="w-4 h-4 mr-2 inline"></i>
                                Add Transaction
                            </a>
                            <a href="#transaction-list" class="nav-link px-4 py-2 text-gray-700 hover:text-primary-600 font-medium">
                                <i data-feather="list" class="w-4 h-4 mr-2 inline"></i>
                                History
                            </a>
                            <a href="#analytics" class="nav-link px-4 py-2 text-gray-700 hover:text-primary-600 font-medium">
                                <i data-feather="pie-chart" class="w-4 h-4 mr-2 inline"></i>
                                Analytics
                            </a>
                            
                            <!-- Dark Mode Toggle -->
                            <button id="theme-toggle" class="ml-4 p-2 rounded-lg hover:bg-gray-100 transition">
                                <i data-feather="moon" class="w-5 h-5 text-gray-600"></i>
                            </button>
                        </div>
                        
                        <!-- Mobile Menu Button -->
                        <button id="mobile-menu-button" class="md:hidden p-2 rounded-lg hover:bg-gray-100 transition">
                            <i data-feather="menu" class="w-6 h-6 text-gray-700"></i>
                        </button>
                    </div>
                    
                    <!-- Mobile Menu -->
                    <div id="mobile-menu" class="hidden md:hidden mobile-menu mt-4 border-t border-gray-200 pt-4">
                        <div class="space-y-1">
                            <a href="#dashboard" class="block px-4 py-3 rounded-lg hover:bg-gray-100 font-medium text-gray-700">
                                <i data-feather="home" class="w-4 h-4 mr-3 inline"></i>
                                Dashboard
                            </a>
                            <a href="#add-transaction" class="block px-4 py-3 rounded-lg hover:bg-gray-100 font-medium text-gray-700">
                                <i data-feather="plus-circle" class="w-4 h-4 mr-3 inline"></i>
                                Add Transaction
                            </a>
                            <a href="#transaction-list" class="block px-4 py-3 rounded-lg hover:bg-gray-100 font-medium text-gray-700">
                                <i data-feather="list" class="w-4 h-4 mr-3 inline"></i>
                                History
                            </a>
                            <a href="#analytics" class="block px-4 py-3 rounded-lg hover:bg-gray-100 font-medium text-gray-700">
                                <i data-feather="pie-chart" class="w-4 h-4 mr-3 inline"></i>
                                Analytics
                            </a>
                            
                            <div class="pt-4 border-t border-gray-200">
                                <button id="mobile-theme-toggle" class="w-full flex items-center px-4 py-3 rounded-lg hover:bg-gray-100 font-medium text-gray-700">
                                    <i data-feather="moon" class="w-4 h-4 mr-3"></i>
                                    Dark Mode
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        `;

        // Add event listeners
        this.addEventListeners();
        this.updateActiveLink();
        this.initThemeToggle();
    }

    addEventListeners() {
        const mobileMenuButton = this.shadowRoot.getElementById('mobile-menu-button');
        const mobileMenu = this.shadowRoot.getElementById('mobile-menu');

        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            const icon = mobileMenuButton.querySelector('i');
            if (mobileMenu.classList.contains('hidden')) {
                icon.setAttribute('data-feather', 'menu');
            } else {
                icon.setAttribute('data-feather', 'x');
            }
            feather.replace();
        });

        // Close mobile menu when clicking on links
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                mobileMenuButton.querySelector('i').setAttribute('data-feather', 'menu');
                feather.replace();
            });
        });

        // Update active link on scroll
        window.addEventListener('scroll', () => this.updateActiveLink());
        
        // Smooth scrolling for anchor links
        const allLinks = this.shadowRoot.querySelectorAll('a[href^="#"]');
        allLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    updateActiveLink() {
        const sections = ['dashboard', 'add-transaction', 'transaction-list', 'analytics'];
        const scrollPosition = window.scrollY + 100;

        let currentSection = 'dashboard';
        
        sections.forEach(section => {
            const element = document.getElementById(section);
            if (element) {
                if (scrollPosition >= element.offsetTop) {
                    currentSection = section;
                }
            }
        });

        // Update active state in both desktop and mobile menus
        const links = this.shadowRoot.querySelectorAll('.nav-link');
        links.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${currentSection}`) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        const mobileLinks = this.shadowRoot.querySelectorAll('#mobile-menu a');
        mobileLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${currentSection}`) {
                link.classList.add('active', 'bg-primary-50', 'text-primary-600');
            } else {
                link.classList.remove('active', 'bg-primary-50', 'text-primary-600');
            }
        });
    }

    initThemeToggle() {
        const themeToggle = this.shadowRoot.getElementById('theme-toggle');
        const mobileThemeToggle = this.shadowRoot.getElementById('mobile-theme-toggle');
        
        const toggleTheme = () => {
            if (document.documentElement.classList.contains('dark')) {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('theme', 'light');
                this.updateThemeIcon('moon');
            } else {
                document.documentElement.classList.add('dark');
                localStorage.setItem('theme', 'dark');
                this.updateThemeIcon('sun');
            }
        };
        
        themeToggle?.addEventListener('click', toggleTheme);
        mobileThemeToggle?.addEventListener('click', toggleTheme);
        
        // Check saved theme preference
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.documentElement.classList.add('dark');
            this.updateThemeIcon('sun');
        } else {
            this.updateThemeIcon('moon');
        }
    }
    
    updateThemeIcon(iconName) {
        const icons = this.shadowRoot.querySelectorAll('[data-feather="sun"], [data-feather="moon"]');
        icons.forEach(icon => {
            icon.setAttribute('data-feather', iconName);
        });
        feather.replace();
    }
}

customElements.define('custom-navbar', CustomNavbar);