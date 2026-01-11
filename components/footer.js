class CustomFooter extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    width: 100%;
                }
                
                .footer-link {
                    transition: all 0.2s ease;
                }
                
                .footer-link:hover {
                    transform: translateY(-2px);
                    color: #0ea5e9;
                }
                
                .social-icon {
                    transition: all 0.2s ease;
                }
                
                .social-icon:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 10px 20px rgba(14, 165, 233, 0.1);
                }
            </style>
            
            <footer class="mt-16 border-t border-gray-200 bg-white">
                <div class="container mx-auto px-4 py-12">
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <!-- Brand Column -->
                        <div class="md:col-span-2">
                            <div class="flex items-center space-x-3 mb-4">
                                <div class="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                                    <i data-feather="dollar-sign" class="text-white"></i>
                                </div>
                                <div>
                                    <h2 class="text-2xl font-bold text-gray-900">PennyPincher<span class="text-primary-600">Pro</span></h2>
                                    <p class="text-sm text-gray-600">Your smart expense tracking companion</p>
                                </div>
                            </div>
                            <p class="text-gray-600 mb-6 max-w-md">
                                Take control of your finances with our intuitive expense tracker. 
                                Save more, stress less, and achieve your financial goals faster.
                            </p>
                            <div class="flex space-x-4">
                                <a href="https://github.com" target="_blank" rel="noopener noreferrer" 
                                   class="social-icon w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-primary-100 hover:text-primary-600">
                                    <i data-feather="github" class="w-5 h-5"></i>
                                </a>
                                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                                   class="social-icon w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-blue-100 hover:text-blue-600">
                                    <i data-feather="twitter" class="w-5 h-5"></i>
                                </a>
                                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                                   class="social-icon w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-blue-100 hover:text-blue-700">
                                    <i data-feather="linkedin" class="w-5 h-5"></i>
                                </a>
                            </div>
                        </div>
                        
                        <!-- Features Column -->
                        <div>
                            <h3 class="font-bold text-gray-900 text-lg mb-4">Features</h3>
                            <ul class="space-y-3">
                                <li>
                                    <a href="#dashboard" class="footer-link flex items-center text-gray-600 hover:text-primary-600">
                                        <i data-feather="check-circle" class="w-4 h-4 mr-2 text-primary-500"></i>
                                        Expense Tracking
                                    </a>
                                </li>
                                <li>
                                    <a href="#analytics" class="footer-link flex items-center text-gray-600 hover:text-primary-600">
                                        <i data-feather="bar-chart-2" class="w-4 h-4 mr-2 text-primary-500"></i>
                                        Smart Analytics
                                    </a>
                                </li>
                                <li>
                                    <a href="#transaction-list" class="footer-link flex items-center text-gray-600 hover:text-primary-600">
                                        <i data-feather="filter" class="w-4 h-4 mr-2 text-primary-500"></i>
                                        Advanced Filtering
                                    </a>
                                </li>
                                <li>
                                    <a href="#" class="footer-link flex items-center text-gray-600 hover:text-primary-600">
                                        <i data-feather="download" class="w-4 h-4 mr-2 text-primary-500"></i>
                                        Data Export
                                    </a>
                                </li>
                            </ul>
                        </div>
                        
                        <!-- Resources Column -->
                        <div>
                            <h3 class="font-bold text-gray-900 text-lg mb-4">Resources</h3>
                            <ul class="space-y-3">
                                <li>
                                    <a href="#" class="footer-link flex items-center text-gray-600 hover:text-primary-600">
                                        <i data-feather="book-open" class="w-4 h-4 mr-2 text-primary-500"></i>
                                        Documentation
                                    </a>
                                </li>
                                <li>
                                    <a href="#" class="footer-link flex items-center text-gray-600 hover:text-primary-600">
                                        <i data-feather="help-circle" class="w-4 h-4 mr-2 text-primary-500"></i>
                                        Support Center
                                    </a>
                                </li>
                                <li>
                                    <a href="#" class="footer-link flex items-center text-gray-600 hover:text-primary-600">
                                        <i data-feather="file-text" class="w-4 h-4 mr-2 text-primary-500"></i>
                                        Privacy Policy
                                    </a>
                                </li>
                                <li>
                                    <a href="#" class="footer-link flex items-center text-gray-600 hover:text-primary-600">
                                        <i data-feather="file-text" class="w-4 h-4 mr-2 text-primary-500"></i>
                                        Terms of Service
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    
                    <!-- Copyright -->
                    <div class="mt-12 pt-8 border-t border-gray-200 text-center text-gray-600">
                        <p class="flex flex-col md:flex-row items-center justify-center space-y-2 md:space-y-0 md:space-x-2">
                            <span>© ${new Date().getFullYear()} PennyPincher Pro. All rights reserved.</span>
                            <span class="hidden md:inline">•</span>
                            <span>Made with <i data-feather="heart" class="w-4 h-4 inline text-red-500"></i> for smart savers</span>
                        </p>
                        <p class="mt-2 text-sm">
                            <i data-feather="cpu" class="w-3 h-3 inline mr-1"></i>
                            Data stored locally in your browser
                        </p>
                    </div>
                </div>
            </footer>
        `;

        // Initialize Feather Icons
        const icons = this.shadowRoot.querySelectorAll('[data-feather]');
        icons.forEach(icon => {
            const iconName = icon.getAttribute('data-feather');
            const svg = feather.icons[iconName].toSvg({
                width: icon.getAttribute('width') || 24,
                height: icon.getAttribute('height') || 24
            });
            icon.parentNode.replaceChild(
                document.createRange().createContextualFragment(svg),
                icon
            );
        });

        // Add smooth scrolling for footer links
        const footerLinks = this.shadowRoot.querySelectorAll('a[href^="#"]');
        footerLinks.forEach(link => {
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
}

customElements.define('custom-footer', CustomFooter);