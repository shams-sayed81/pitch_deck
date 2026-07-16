/* ==========================================================================
   VoltLuxe Market Pitch Deck - Premium Interactive Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Navigation State
    const wrapper = document.querySelector('.slides-wrapper');
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;
    let currentSlide = 0;
    let isTransitioning = false;
    const transitionCooldown = 800; // ms matching CSS --transition-slow

    // HUD Elements
    const progressBar = document.querySelector('.hud-progress-bar');
    const slideNumCurrent = document.querySelector('.slide-number span');
    const slideNumTotal = document.querySelector('.slide-number-total');
    const btnPrev = document.querySelector('.nav-btn.prev');
    const btnNext = document.querySelector('.nav-btn.next');

    // Touch Swipe State
    let touchStartX = 0;
    let touchEndX = 0;
    const minSwipeDistance = 50; // px

    // Initialize HUD
    if (slideNumTotal) {
        slideNumTotal.textContent = String(totalSlides).padStart(2, '0');
    }
    updateHUD();

    // ==========================================================================
    // Slide Navigation Functions
    // ==========================================================================

    function goToSlide(index) {
        if (isTransitioning || index < 0 || index >= totalSlides || index === currentSlide) return;

        isTransitioning = true;
        
        // Remove active class from old slide to trigger exit animations
        slides[currentSlide].classList.remove('active');

        // Apply slide animation class (next vs prev)
        const directionClass = index > currentSlide ? 'slide-enter-next' : 'slide-enter-prev';
        slides[index].classList.add(directionClass);
        
        currentSlide = index;
        
        // Translate slides wrapper
        wrapper.style.transform = `translateX(-${currentSlide * 100}vw)`;

        // Force repaint then remove transition classes and add active class
        setTimeout(() => {
            slides[currentSlide].classList.remove('slide-enter-next', 'slide-enter-prev');
            slides[currentSlide].classList.add('active');
            updateHUD();
            
            // Trigger slide-specific animations
            handleSlideActivation(currentSlide);
            
            setTimeout(() => {
                isTransitioning = false;
            }, 300); // Small buffer for finish
        }, 50);
    }

    function nextSlide() {
        if (currentSlide < totalSlides - 1) {
            goToSlide(currentSlide + 1);
        }
    }

    function prevSlide() {
        if (currentSlide > 0) {
            goToSlide(currentSlide - 1);
        }
    }

    function updateHUD() {
        // Progress Bar
        const percentage = (currentSlide / (totalSlides - 1)) * 100;
        progressBar.style.width = `${percentage}%`;

        // Slide counter
        if (slideNumCurrent) {
            slideNumCurrent.textContent = String(currentSlide + 1).padStart(2, '0');
        }

        // Prev/Next button states
        btnPrev.style.opacity = currentSlide === 0 ? '0.3' : '1';
        btnPrev.style.pointerEvents = currentSlide === 0 ? 'none' : 'auto';
        
        btnNext.style.opacity = currentSlide === totalSlides - 1 ? '0.3' : '1';
        btnNext.style.pointerEvents = currentSlide === totalSlides - 1 ? 'none' : 'auto';
    }

    // ==========================================================================
    // Event Listeners for Navigation
    // ==========================================================================

    // Button Clicks
    btnPrev.addEventListener('click', prevSlide);
    btnNext.addEventListener('click', nextSlide);

    // Keyboard controls
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
            nextSlide();
        } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
            prevSlide();
        } else if (e.key === 'Home') {
            goToSlide(0);
        } else if (e.key === 'End') {
            goToSlide(totalSlides - 1);
        }
    });

    // Mouse Wheel Scroll (with cooldown throttle to prevent multi-skips)
    let lastScrollTime = 0;
    document.addEventListener('wheel', (e) => {
        const currentTime = new Date().getTime();
        if (currentTime - lastScrollTime < transitionCooldown) return;

        const activeSlide = document.querySelector('.slide.active');
        if (activeSlide) {
            const isScrollable = activeSlide.scrollHeight > activeSlide.clientHeight;
            if (isScrollable) {
                // If scrolling down, check if we have reached the bottom boundary
                if (e.deltaY > 30) {
                    const isAtBottom = Math.abs(activeSlide.scrollHeight - activeSlide.clientHeight - activeSlide.scrollTop) < 4;
                    if (!isAtBottom) {
                        return; // Let internal slide scrolling happen
                    }
                }
                // If scrolling up, check if we have reached the top boundary
                else if (e.deltaY < -30) {
                    const isAtTop = activeSlide.scrollTop <= 1;
                    if (!isAtTop) {
                        return; // Let internal slide scrolling happen
                    }
                }
            }
        }

        if (e.deltaY > 30) {
            nextSlide();
            lastScrollTime = currentTime;
        } else if (e.deltaY < -30) {
            prevSlide();
            lastScrollTime = currentTime;
        }
    }, { passive: true });

    // Touch Swipe Gestures
    document.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    document.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const deltaX = touchEndX - touchStartX;
        if (Math.abs(deltaX) > minSwipeDistance) {
            if (deltaX < 0) {
                nextSlide(); // Swiped left -> next
            } else {
                prevSlide(); // Swiped right -> prev
            }
        }
    }

    // ==========================================================================
    // Slide Specific Animations & Features
    // ==========================================================================

    // Active triggers
    function handleSlideActivation(slideIndex) {
        // Slide 7: AI Chat Assistant Typing Effect
        if (slideIndex === 6) { // 0-indexed slide 7 is index 6
            startAIChatDemo();
        }

        // Slide 12: Business Model Stats Counter
        if (slideIndex === 11) { // slide 12
            animateMetrics();
        }
    }

    // Interactive Tabs: Seller Dashboard
    const sellerTabs = document.querySelectorAll('.seller-tabs-container .dashboard-tab');
    const sellerViewportImg = document.getElementById('seller-viewport-img');
    const sellerViewport = sellerViewportImg.parentElement;

    sellerTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active from others
            sellerTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Handle Mobile Mode view
            const isMobile = tab.getAttribute('data-mobile') === 'true';
            if (isMobile) {
                sellerViewport.classList.add('mobile-mode');
            } else {
                sellerViewport.classList.remove('mobile-mode');
            }
            
            // Update Image
            const imgPath = tab.getAttribute('data-image');
            sellerViewportImg.style.opacity = '0';
            setTimeout(() => {
                sellerViewportImg.src = imgPath;
                sellerViewportImg.style.opacity = '1';
            }, 200);
        });
    });

    // Interactive Tabs: Admin Dashboard
    const adminTabs = document.querySelectorAll('.admin-tabs-container .dashboard-tab');
    const adminViewportImg = document.getElementById('admin-viewport-img');
    const adminViewport = adminViewportImg.parentElement;

    adminTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active from others
            adminTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Handle Mobile Mode view
            const isMobile = tab.getAttribute('data-mobile') === 'true';
            if (isMobile) {
                adminViewport.classList.add('mobile-mode');
            } else {
                adminViewport.classList.remove('mobile-mode');
            }
            
            // Update Image
            const imgPath = tab.getAttribute('data-image');
            adminViewportImg.style.opacity = '0';
            setTimeout(() => {
                adminViewportImg.src = imgPath;
                adminViewportImg.style.opacity = '1';
            }, 200);
        });
    });

    // Interactive Tabs: Store Nearby Selector (Slide 8)
    const outletRows = document.querySelectorAll('.outlets-list .outlet-row');
    const storeMapImg = document.getElementById('store-map-img');

    // Default zoom to Nexus on load
    if (storeMapImg) {
        storeMapImg.style.transform = 'scale(1.4)';
        storeMapImg.style.transformOrigin = '70% 46%';
    }

    outletRows.forEach(row => {
        row.addEventListener('click', () => {
            outletRows.forEach(r => r.classList.remove('active'));
            row.classList.add('active');

            const store = row.getAttribute('data-store');
            
            // Pan & Zoom the static map screenshot around coordinates of the selected store
            if (store === 'alpha') {
                storeMapImg.style.transform = 'scale(1.4)';
                storeMapImg.style.transformOrigin = '35% 35%';
            } else if (store === 'nexus') {
                storeMapImg.style.transform = 'scale(1.4)';
                storeMapImg.style.transformOrigin = '70% 46%';
            } else if (store === 'matrix') {
                storeMapImg.style.transform = 'scale(1.4)';
                storeMapImg.style.transformOrigin = '28% 53%';
            }
        });
    });

    // ==========================================================================
    // AI Chat Assistant Simulated Typing Script
    // ==========================================================================
    const chatBody = document.getElementById('ai-chat-body');
    let chatTimeoutId = null;

    function startAIChatDemo() {
        // Clear previous simulation
        if (chatTimeoutId) clearTimeout(chatTimeoutId);
        chatBody.innerHTML = '';

        const messages = [
            { sender: 'user', text: "I need a high-end laptop for 3D rendering in Blender and playing AAA games, with a budget around $3000." },
            { sender: 'assistant', text: "Analyzing <b>VoltLuxe Multi-Store Catalog</b> and matching specifications... 🔍" },
            { 
                sender: 'assistant', 
                text: "I highly recommend the <b>ASUS ROG Zephyrus G16</b> from <i>Nexus Tech Store</i>:<br><br>• Intel Core Ultra 9 with AI NPU<br>• NVIDIA RTX 4090 GPU (16GB GDDR6)<br>• 32GB RAM & 2TB PCIe 4.0 SSD<br>• OLED 240Hz Nebula Display<br><br><b>Price: $2899.99</b> (Save $300 - Hot Deal!)",
                embedLaptop: true
            },
            { sender: 'user', text: "That fits my specs perfectly. Can I order it now?" },
            { sender: 'assistant', text: "Absolutely! I have added 1 unit of <b>ASUS ROG Zephyrus G16</b> to your cart with the code <b>WELCOME20</b> pre-applied. The checkout is ready for you! 🛒🚀" }
        ];

        let msgIndex = 0;

        function renderNextMessage() {
            if (msgIndex >= messages.length) return;

            const msg = messages[msgIndex];
            const bubble = document.createElement('div');
            bubble.className = `chat-bubble ${msg.sender} stagger-in`;
            
            // Add text or simulate loading indicator first
            if (msg.sender === 'assistant' && msg.text.length > 30) {
                bubble.innerHTML = '<span class="typing-dots"><span>.</span><span>.</span><span>.</span></span>';
                chatBody.appendChild(bubble);
                chatBody.scrollTop = chatBody.scrollHeight;
                
                chatTimeoutId = setTimeout(() => {
                    bubble.innerHTML = msg.text;
                    if (msg.embedLaptop) {
                        bubble.appendChild(createLaptopCardEmbed());
                    }
                    chatBody.scrollTop = chatBody.scrollHeight;
                    msgIndex++;
                    chatTimeoutId = setTimeout(renderNextMessage, 2000);
                }, 1500);
            } else {
                bubble.innerHTML = msg.text;
                chatBody.appendChild(bubble);
                chatBody.scrollTop = chatBody.scrollHeight;
                msgIndex++;
                chatTimeoutId = setTimeout(renderNextMessage, 1800);
            }
        }

        renderNextMessage();
    }

    function createLaptopCardEmbed() {
        const embed = document.createElement('div');
        embed.className = 'laptop-card-embed';
        embed.innerHTML = `
            <img src="../screenshots/product_details_user_web.png" alt="ROG Laptop">
            <div style="flex-grow: 1;">
                <h5 style="font-size: 0.8rem; margin: 0; color: #fff;">ASUS ROG Zephyrus G16</h5>
                <p style="font-size: 0.7rem; margin: 0; color: var(--primary-color); font-weight: 700; font-family: 'Orbitron';">$2899.99</p>
            </div>
            <span style="font-size: 0.7rem; background: var(--success-color); color: #000; padding: 2px 6px; border-radius: 4px; font-weight: bold;">9.8 ★</span>
        `;
        return embed;
    }

    // ==========================================================================
    // Stat Metrics Counters Animate
    // ==========================================================================
    function animateMetrics() {
        const metrics = document.querySelectorAll('.animate-num');
        metrics.forEach(metric => {
            const target = parseFloat(metric.getAttribute('data-target'));
            const duration = 1500; // ms
            const stepTime = 30; // ms
            const steps = duration / stepTime;
            const stepVal = target / steps;
            let current = 0;
            const isPercent = metric.textContent.includes('%');
            const isDollar = metric.textContent.includes('$');
            const isDecimal = target % 1 !== 0;

            const timer = setInterval(() => {
                current += stepVal;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                
                let displayVal = current;
                if (isDecimal) {
                    displayVal = current.toFixed(2);
                } else {
                    displayVal = Math.floor(current);
                }

                if (isPercent) {
                    metric.innerHTML = displayVal + '%';
                } else if (isDollar) {
                    metric.innerHTML = '$' + displayVal;
                } else {
                    metric.innerHTML = displayVal.toLocaleString();
                }
            }, stepTime);
        });
    }

    // Initialize first slide as active
    slides[0].classList.add('active');
    handleSlideActivation(0);
});
