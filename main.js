document.addEventListener('DOMContentLoaded', function () {

    // === Theme Toggle Logic ===
    var themeToggleBtn = document.getElementById('theme-toggle');
    var html = document.documentElement;

    function getStoredTheme() {
        try {
            return localStorage.getItem('theme');
        } catch (e) {
            return null;
        }
    }

    function setStoredTheme(value) {
        try {
            localStorage.setItem('theme', value);
        } catch (e) {
            // localStorage not available
        }
    }

    // Default to dark mode
    var storedTheme = getStoredTheme();
    if (storedTheme === 'light') {
        html.classList.remove('dark');
    } else {
        html.classList.add('dark');
        if (storedTheme === null) {
            setStoredTheme('dark');
        }
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', function () {
            if (html.classList.contains('dark')) {
                html.classList.remove('dark');
                setStoredTheme('light');
            } else {
                html.classList.add('dark');
                setStoredTheme('dark');
            }
        });
    }

    // === Mobile Menu Logic ===
    var mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    var mobileMenu = document.getElementById('mobile-menu');
    var menuIcon = document.getElementById('menu-icon');
    var mobileMenuLinks = document.querySelectorAll('#mobile-menu a');
    var isMenuOpen = false;

    function openMobileMenu() {
        // CORRECCIÓN: El menú principal debe usar su propia altura base
        mobileMenu.style.maxHeight = mobileMenu.scrollHeight + "px";
        menuIcon.textContent = 'close';
        isMenuOpen = true;
    }

    function closeMobileMenu() {
        mobileMenu.style.maxHeight = '0';
        menuIcon.textContent = 'menu';
        isMenuOpen = false;
    }

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function () {
            if (isMenuOpen) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });
    }

    // === Mobile Productos Submenu Logic ===
    var mobileProductosToggle = document.getElementById('mobile-productos-toggle');
    var mobileProductosMenu = document.getElementById('mobile-productos-menu');
    var mobileProductosIcon = document.getElementById('mobile-productos-icon');
    var isProductosOpen = false;

    if (mobileProductosToggle) {
        mobileProductosToggle.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();

            if (isProductosOpen) {
                // CORRECCIÓN: Antes de cerrar, calculamos la altura base original restando el submenú
                var baseHeight = mobileMenu.scrollHeight - mobileProductosMenu.scrollHeight;

                mobileProductosMenu.style.maxHeight = '0';
                mobileProductosIcon.style.transform = 'rotate(0deg)';
                isProductosOpen = false;

                // Devolvemos el menú principal a su tamaño normal
                mobileMenu.style.maxHeight = baseHeight + "px";
            } else {
                // CORRECCIÓN: Adiós al '360px'. Usamos la altura real completa de los 13 ítems
                var submenuHeight = mobileProductosMenu.scrollHeight;

                mobileProductosMenu.style.maxHeight = submenuHeight + "px";
                mobileProductosIcon.style.transform = 'rotate(180deg)';
                isProductosOpen = true;

                // CORRECCIÓN: El menú padre se expande sumando su tamaño actual + el tamaño del nuevo submenú
                mobileMenu.style.maxHeight = (mobileMenu.scrollHeight + submenuHeight) + "px";
            }
        });

        // Add transition styles
        mobileProductosMenu.style.transition = 'max-height 0.3s ease-in-out';
        mobileProductosIcon.style.transition = 'transform 0.3s ease-in-out';
    }

    // Close mobile menu when clicking on a link
    mobileMenuLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            closeMobileMenu();
            isProductosOpen = false;
            if (mobileProductosMenu) {
                mobileProductosMenu.style.maxHeight = '0';
                if (mobileProductosIcon) {
                    mobileProductosIcon.style.transform = 'rotate(0deg)';
                }
            }
        });
    });

    // Also handle clicks on productos submenu links
    var productosLinks = document.querySelectorAll('#mobile-productos-menu a');
    productosLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            closeMobileMenu();
            isProductosOpen = false;
            if (mobileProductosMenu) {
                mobileProductosMenu.style.maxHeight = '0';
                if (mobileProductosIcon) {
                    mobileProductosIcon.style.transform = 'rotate(0deg)';
                }
            }
        });
    });

    // === Scroll Reveal Targets ===
    function prepareRevealTargets() {
        var heroBlocks = document.querySelectorAll('#inicio .max-w-7xl > div:first-child');
        heroBlocks.forEach(function (block, index) {
            block.classList.add('reveal-on-scroll');
            block.style.setProperty('--reveal-delay', (index * 200) + 'ms');
            block.classList.add(index === 0 ? 'reveal-left' : 'reveal-right');
        });

        var heroButtons = document.querySelectorAll('#inicio a, #contacto a, #productos button');
        heroButtons.forEach(function (element, index) {
            element.classList.add('hover-lift');
            if (index < 3) {
                element.classList.add('reveal-on-scroll');
                element.style.setProperty('--reveal-delay', (index * 90) + 'ms');
            }
        });

        var productCards = document.querySelectorAll('#productos .grid > div[id]');
        productCards.forEach(function (card, index) {
            card.classList.add('reveal-on-scroll', 'scale-in', 'hover-lift');
            card.style.setProperty('--reveal-delay', ((index % 4) * 85) + 'ms');
        });

        var strategyCards = document.querySelectorAll('#estrategia .grid > div');
        strategyCards.forEach(function (card, index) {
            card.classList.add('reveal-on-scroll', 'scale-in', 'hover-lift');
            card.style.setProperty('--reveal-delay', ((index % 3) * 110) + 'ms');
        });

        var galleryColumns = document.querySelectorAll('#galeria > div > div');
        galleryColumns.forEach(function (column, index) {
            column.classList.add('reveal-on-scroll', 'scale-in');
            column.style.setProperty('--reveal-delay', (index * 140) + 'ms');
            column.classList.add(index === 0 ? 'reveal-left' : 'reveal-right');
        });

        var contactColumns = document.querySelectorAll('#contacto .grid > div');
        contactColumns.forEach(function (column, index) {
            column.classList.add('reveal-on-scroll', 'scale-in');
            column.style.setProperty('--reveal-delay', (index * 140) + 'ms');
            column.classList.add(index === 0 ? 'reveal-left' : 'reveal-right');
        });

        var textRevealTargets = document.querySelectorAll('#productos .text-center h2, #productos .text-center p, #nosotros h2, #nosotros p, #estrategia .text-center h2, #estrategia .text-center p, #estrategia .grid h3, #estrategia .grid p, #galeria h3, #contacto h2, #contacto h4, #contacto p, footer h4, footer p, footer li');
        textRevealTargets.forEach(function (element, index) {
            element.classList.add('text-reveal');
            element.style.setProperty('--text-delay', ((index % 6) * 180) + 'ms');
        });
    }

    prepareRevealTargets();

    // === Hero Entrance Animations ===
    function initHeroAnimations() {
        var heroTitle = document.querySelector('#inicio h1');
        var heroParagraph = document.querySelector('#inicio p');
        var heroButtons = document.querySelectorAll('#inicio .mt-8 a');
        var heroMedia = document.querySelector('#inicio img[alt*="Camiseta"]');
        var heroGlow = document.querySelector('#inicio .absolute.-inset-4');
        var heroPanel = document.querySelector('#inicio .max-w-7xl > div');

        window.setTimeout(function () {
            if (heroTitle) {
                heroTitle.classList.add('hero-entrance', 'hero-entrance-slow');
            }

            if (heroParagraph) {
                heroParagraph.classList.add('hero-entrance', 'hero-entrance-delayed');
            }

            heroButtons.forEach(function (button, index) {
                button.classList.add('hero-entrance');
                if (index === 0) {
                    button.classList.add('hero-entrance-delayed-more');
                } else {
                    button.classList.add('hero-entrance-delayed');
                }
            });

            if (heroMedia) {
                heroMedia.classList.add('hero-image-hover');
            }

            if (heroGlow) {
                heroGlow.classList.add('hero-accent-glow');
            }

            if (heroPanel) {
                heroPanel.classList.add('is-visible');
            }
        }, 350);
    }

    initHeroAnimations();

    // === Scroll Reveal Observer ===
    function initScrollRevealAnimations() {
        var revealTargets = document.querySelectorAll('.reveal-on-scroll, .text-reveal');

        if (!revealTargets.length) {
            return;
        }

        var reduceMotion = false;
        if (window.matchMedia) {
            reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        }

        if (reduceMotion || !('IntersectionObserver' in window)) {
            revealTargets.forEach(function (target) {
                target.classList.add('is-visible');
            });
            return;
        }

        var revealObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    window.setTimeout(function () {
                        entry.target.classList.add('is-visible');
                    }, 80);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            rootMargin: '0px 0px -5% 0px',
            threshold: 0.12
        });

        revealTargets.forEach(function (target) {
            var rect = target.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
                window.setTimeout(function () {
                    target.classList.add('is-visible');
                }, 350);
                return;
            }

            revealObserver.observe(target);
        });
    }

    initScrollRevealAnimations();

    // === Microinteracciones sutiles ===
    function initMicroInteractions() {
        var featureBadge = document.querySelector('#nosotros .inline-block');
        if (featureBadge) {
            featureBadge.classList.add('float-gentle');
        }

        var logoRings = document.querySelectorAll('.w-10.h-10.rounded-full.overflow-hidden');
        logoRings.forEach(function (logo) {
            logo.classList.add('hover-lift');
        });

        var navBar = document.querySelector('nav');
        function updateNavState() {
            if (!navBar) {
                return;
            }

            if (window.scrollY > 12) {
                navBar.style.boxShadow = '0 14px 34px rgba(0, 0, 0, 0.14)';
            } else {
                navBar.style.boxShadow = '';
            }
        }

        window.addEventListener('scroll', updateNavState, { passive: true });
        updateNavState();
    }

    initMicroInteractions();

    // === Services Carousels Logic ===
    function initServiceCarousels() {
        var carousels = document.querySelectorAll('[data-service-carousel]');

        carousels.forEach(function (carousel) {
            var slides = carousel.querySelectorAll('[data-service-slide]');
            var dotsContainer = carousel.querySelector('[data-service-dots]');
            var dots = [];
            var currentIndex = 0;
            var timer = null;
            var interval = parseInt(carousel.getAttribute('data-interval'), 10) || 4500;

            if (!slides.length) {
                return;
            }

            if (!dotsContainer) {
                dotsContainer = document.createElement('div');
                dotsContainer.setAttribute('data-service-dots', '');
                dotsContainer.className = 'absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10';
                carousel.appendChild(dotsContainer);
            }

            dotsContainer.innerHTML = '';

            slides.forEach(function (slide, index) {
                var dot = document.createElement('button');
                dot.type = 'button';
                dot.setAttribute('data-service-dot', '');
                dot.setAttribute('aria-label', 'Ver imagen ' + (index + 1));
                dot.className = 'service-carousel-dot w-2.5 h-2.5 rounded-full ' + (index === 0 ? 'active bg-white/80' : 'bg-white/50');
                dotsContainer.appendChild(dot);
                dots.push(dot);

                if (index === 0) {
                    slide.classList.add('active');
                } else {
                    slide.classList.remove('active');
                }
            });

            var slideTimer = null;

            function showSlide(index) {
                if (index === currentIndex || index < 0 || index >= slides.length) {
                    return;
                }

                var previousIndex = currentIndex;

                slides[previousIndex].classList.remove('active');
                if (dots[previousIndex]) {
                    dots[previousIndex].classList.remove('active');
                    dots[previousIndex].classList.remove('bg-white/80');
                    dots[previousIndex].classList.add('bg-white/50');
                }

                if (slideTimer) {
                    clearTimeout(slideTimer);
                }

                slideTimer = window.setTimeout(function () {
                    currentIndex = index;
                    slides[currentIndex].classList.add('active');

                    if (dots[currentIndex]) {
                        dots[currentIndex].classList.add('active');
                        dots[currentIndex].classList.remove('bg-white/50');
                        dots[currentIndex].classList.add('bg-white/80');
                    }
                }, 60);
            }

            function nextSlide() {
                var nextIndex = (currentIndex + 1) % slides.length;
                showSlide(nextIndex);
            }

            function startAutoplay() {
                if (slides.length < 2) {
                    return;
                }

                stopAutoplay();
                timer = setInterval(nextSlide, interval);
            }

            function stopAutoplay() {
                if (timer) {
                    clearInterval(timer);
                    timer = null;
                }
            }

            dots.forEach(function (dot, dotIndex) {
                dot.addEventListener('click', function () {
                    showSlide(dotIndex);
                    startAutoplay();
                });
            });

            if (slides.length > 1) {
                slides[0].classList.add('active');
            }

            carousel.addEventListener('mouseenter', stopAutoplay);
            carousel.addEventListener('mouseleave', startAutoplay);

            // === Touch Swipe Support ===
            var touchStartX = 0;
            var touchStartY = 0;

            carousel.addEventListener('touchstart', function (e) {
                touchStartX = e.changedTouches[0].screenX;
                touchStartY = e.changedTouches[0].screenY;
                stopAutoplay();
            }, { passive: true });

            carousel.addEventListener('touchend', function (e) {
                var diffX = e.changedTouches[0].screenX - touchStartX;
                var diffY = e.changedTouches[0].screenY - touchStartY;

                if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
                    if (diffX > 0) {
                        var prevIndex = currentIndex - 1;
                        if (prevIndex < 0) prevIndex = slides.length - 1;
                        showSlide(prevIndex);
                    } else {
                        var nextIndex = (currentIndex + 1) % slides.length;
                        showSlide(nextIndex);
                    }
                }

                startAutoplay();
            }, { passive: true });

            startAutoplay();
        });
    }

    initServiceCarousels();

    // === Catalog Expand/Collapse Logic ===
    var toggleCatalogBtn = document.getElementById('toggle-catalog-btn');
    var extraCards = document.querySelectorAll('.product-card-extra');
    var toggleCatalogText = document.getElementById('toggle-catalog-text');
    var toggleCatalogIcon = document.getElementById('toggle-catalog-icon');
    var isCatalogExpanded = false;

    if (toggleCatalogBtn) {
        toggleCatalogBtn.addEventListener('click', function () {
            isCatalogExpanded = !isCatalogExpanded;

            extraCards.forEach(function (card) {
                if (isCatalogExpanded) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });

            if (isCatalogExpanded) {
                toggleCatalogText.textContent = 'Ver menos';
                toggleCatalogIcon.style.transform = 'rotate(180deg)';
            } else {
                toggleCatalogText.textContent = 'Ver catálogo completo';
                toggleCatalogIcon.style.transform = 'rotate(0deg)';

                // Retorno táctico suave al encabezado de la sección al cerrar
                document.getElementById('productos').scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // === Interceptar clicks del Navbar para productos ocultos ===
    var allNavLinks = document.querySelectorAll('nav a[href^="#"]');

    allNavLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
            var targetId = this.getAttribute('href').substring(1);
            var targetCard = document.getElementById(targetId);

            // Si la tarjeta existe y es una de las ocultas (tiene la clase extra)
            if (targetCard && targetCard.classList.contains('product-card-extra')) {

                // 1. Si el catálogo está cerrado, lo abrimos al vuelo
                if (!isCatalogExpanded) {
                    isCatalogExpanded = true;
                    extraCards.forEach(function (card) {
                        card.style.display = 'flex';
                    });
                    if (toggleCatalogText) toggleCatalogText.textContent = 'Ver menos';
                    if (toggleCatalogIcon) toggleCatalogIcon.style.transform = 'rotate(180deg)';
                }

                // 2. Frenamos el salto rústico por defecto del navegador
                e.preventDefault();

                // 3. Le damos 50ms al navegador para que asimile el "display: flex" y calcule las coordenadas reales
                setTimeout(function () {
                    var elementPosition = targetCard.getBoundingClientRect().top + window.scrollY;
                    // Restamos 80px para que la tarjeta no quede tapada por tu navbar sticky (h-16 = 64px + margen)
                    var offsetPosition = elementPosition - 80;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }, 50);
            }
        });
    });

    // === Reviews Data and Carousel Logic ===
    var reviewsData = [
        {
            stars: 5,
            text: '"Excelente atención, muy buena calidad de los productos y rapidez en la entrega. Super recomendables!"',
            author: 'Ayelen de los Ángeles Rodriguez',
            role: 'Cliente Verificado',
            initials: 'AR',
            avatarColor: 'bg-blue-300',
            initialsColor: 'text-blue-600',
            ringColor: 'ring-white dark:ring-blue-700'
        },
        {
            stars: 5,
            text: '"El grabado láser en los mates quedó increíble. Un detalle único para mi empresa. ¡Volveré a comprar!"',
            author: 'Juan Pablo Martinez',
            role: 'Cliente Corporativo',
            initials: 'JP',
            avatarColor: 'bg-gray-300',
            initialsColor: 'text-gray-600',
            ringColor: 'ring-white dark:ring-gray-700'
        },
        {
            stars: 4.5,
            text: '"Pedí unas gorras personalizadas para mi banda y quedaron brutales. La tela y el bordado de diez."',
            author: 'Matías Gomez',
            role: 'Músico',
            initials: 'MG',
            avatarColor: 'bg-gray-300',
            initialsColor: 'text-gray-600',
            ringColor: 'ring-white dark:ring-gray-700'
        }
    ];

    // Function to generate star rating HTML
    function generateStars(rating) {
        var starsHTML = '';
        var fullStars = Math.floor(rating);
        var hasHalfStar = rating % 1 !== 0;

        for (var i = 0; i < fullStars; i++) {
            starsHTML += '<span class="material-icons text-yellow-400 text-sm">star</span>';
        }

        if (hasHalfStar) {
            starsHTML += '<span class="material-icons text-yellow-400 text-sm">star_half</span>';
        }

        return starsHTML;
    }

    // Function to generate review HTML
    function generateReviewHTML(review, isActive) {
        var activeClass = isActive ? ' active' : '';
        return '<div class="review-slide' + activeClass + '">' +
            '<div class="flex items-center mb-4">' +
            generateStars(review.stars) +
            '</div>' +
            '<p class="text-gray-700 dark:text-gray-300 italic mb-6 text-lg">' + review.text + '</p>' +
            '<div class="flex items-center">' +
            '<div class="w-10 h-10 rounded-full ' + review.avatarColor + ' overflow-hidden mr-3 ring-2 ' + review.ringColor + ' flex items-center justify-center ' + review.initialsColor + ' font-bold">' +
            review.initials +
            '</div>' +
            '<div>' +
            '<p class="font-bold text-gray-900 dark:text-white text-sm">' + review.author + '</p>' +
            '<p class="text-xs text-gray-500">' + review.role + '</p>' +
            '</div>' +
            '</div>' +
            '</div>';
    }

    // Render reviews into the container
    var reviewsContainer = document.getElementById('reviews-container');
    if (reviewsContainer && reviewsData.length > 0) {
        var reviewsHTML = '';
        reviewsData.forEach(function (review, index) {
            reviewsHTML += generateReviewHTML(review, index === 0);
        });
        reviewsContainer.innerHTML = reviewsHTML;

        // Initialize carousel after rendering
        var reviews = document.querySelectorAll('.review-slide');
        var currentReview = 0;

        if (reviews.length > 1) {
            function getRandomIndex(excludeIndex) {
                var next;
                do {
                    next = Math.floor(Math.random() * reviews.length);
                } while (next === excludeIndex);
                return next;
            }

            function showReview(newIndex) {
                if (newIndex === currentReview) return;

                // Fade out current
                reviews[currentReview].classList.remove('active');

                // After the CSS fade-out transition ends, fade in the new one
                setTimeout(function () {
                    currentReview = newIndex;
                    reviews[currentReview].classList.add('active');
                }, 500); // matches the CSS transition duration
            }

            function nextRandomReview() {
                var randomIndex = getRandomIndex(currentReview);
                showReview(randomIndex);
            }

            setInterval(nextRandomReview, 30000);
        }
    }

});
