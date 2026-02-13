// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {

    // ==================== LIGHTBOX GALLERY ====================
    let currentImageIndex = 0;
    let currentImages = [];

    // Create lightbox HTML
    const lightboxHTML = `
        <div id="lightbox" class="lightbox">
            <div class="lightbox-close">&times;</div>
            <div class="lightbox-prev">&#10094;</div>
            <div class="lightbox-next">&#10095;</div>
            <div class="lightbox-content">
                <img src="" alt="" id="lightbox-image">
                <div class="lightbox-caption"></div>
            </div>
            <div class="lightbox-counter"></div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', lightboxHTML);

    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxCaption = document.querySelector('.lightbox-caption');
    const lightboxCounter = document.querySelector('.lightbox-counter');
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');

    // Function to open lightbox
    function openLightbox(index, images) {
        currentImages = images;
        currentImageIndex = index;
        showImage(currentImageIndex);
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Function to show specific image
    function showImage(index) {
        const imageData = currentImages[index];
        lightboxImage.src = imageData.src;
        lightboxImage.alt = imageData.alt;
        lightboxCaption.innerHTML = `
            <h3>${imageData.title}</h3>
            <p>${imageData.description}</p>
        `;
        lightboxCounter.textContent = `${index + 1} / ${currentImages.length}`;
    }

    // Close lightbox
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Navigate to previous image
    function prevImage() {
        currentImageIndex = (currentImageIndex - 1 + currentImages.length) % currentImages.length;
        showImage(currentImageIndex);
    }

    // Navigate to next image
    function nextImage() {
        currentImageIndex = (currentImageIndex + 1) % currentImages.length;
        showImage(currentImageIndex);
    }

    // Event listeners for lightbox controls
    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', prevImage);
    nextBtn.addEventListener('click', nextImage);

    // Close on background click
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') prevImage();
        if (e.key === 'ArrowRight') nextImage();
    });

    // Add click handlers to all grid items
    function setupGallery() {
        document.querySelectorAll('.grid-item').forEach((item, index) => {
            item.addEventListener('click', function() {
                // Get all visible images in current tab
                const activeTab = this.closest('.tab-content');
                const visibleItems = activeTab.querySelectorAll('.grid-item');
                
                const images = Array.from(visibleItems).map(gridItem => {
                    const img = gridItem.querySelector('img');
                    const title = gridItem.querySelector('.grid-overlay h3').textContent;
                    const description = gridItem.querySelector('.grid-overlay p').textContent;
                    
                    return {
                        src: img.src,
                        alt: img.alt,
                        title: title,
                        description: description
                    };
                });
                
                const clickedIndex = Array.from(visibleItems).indexOf(this);
                openLightbox(clickedIndex, images);
            });
        });
    }

    // Initial setup
    setupGallery();

    // ==================== CURSOR TRAIL EFFECT ====================
    let lastTrailTime = 0;
    const trailInterval = 30; // milliseconds between trail particles

    document.addEventListener('mousemove', (e) => {
        const currentTime = Date.now();
        
        if (currentTime - lastTrailTime > trailInterval) {
            createTrailParticle(e.clientX, e.clientY);
            lastTrailTime = currentTime;
        }
    });

    function createTrailParticle(x, y) {
        const trail = document.createElement('div');
        trail.classList.add('cursor-trail');
        trail.style.left = x + 'px';
        trail.style.top = y + 'px';
        
        // Random size variation
        const size = Math.random() * 6 + 4;
        trail.style.width = size + 'px';
        trail.style.height = size + 'px';
        
        document.body.appendChild(trail);
        
        // Remove after animation completes
        setTimeout(() => trail.remove(), 600);
    }

    // ==================== CONFETTI EFFECT ====================
    function createConfetti(e) {
        const colors = ['#ff3366', '#00ffff', '#ffff00', '#00ff00', '#ff00ff', '#ff6600'];
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.style.left = e.clientX + (Math.random() - 0.5) * 300 + 'px';
            confetti.style.top = e.clientY + (Math.random() - 0.5) * 300 + 'px';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 0.3 + 's';
            confetti.style.width = (Math.random() * 10 + 5) + 'px';
            confetti.style.height = confetti.style.width;
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 3000);
        }
    }

    // Add confetti to "Playable Games" title
    const gamesTitle = document.getElementById('games-title');
    if (gamesTitle) {
        gamesTitle.addEventListener('mouseenter', createConfetti);
    }

    // ==================== NAVIGATION SCROLL EFFECT ====================
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('nav');
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ==================== SMOOTH SCROLL ====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ==================== PARALLAX HERO IMAGE ====================
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroImg = document.getElementById('hero-img');
        if (heroImg) {
            heroImg.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // ==================== TAB FUNCTIONALITY ====================
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            const container = this.closest('.tab-container');
            
            // Remove active class from all tabs and content in this container
            container.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            container.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            this.classList.add('active');
            const targetContent = container.querySelector(`#${tabId}`);
            
            if (targetContent) {
                targetContent.classList.add('active');
                
                // Animate new content
                animateTabContent(container);
                
                // Re-setup gallery for new images
                setupGallery();
            }
        });
    });

    function animateTabContent(container) {
        container.querySelectorAll('.tab-content.active .grid-item, .tab-content.active .game-item').forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(50px)';
            
            setTimeout(() => {
                el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    // ==================== INTERSECTION OBSERVER ====================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    document.querySelectorAll('.grid-item, .game-item, .experience-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(el);
    });

    // ==================== FLOATING SHAPES ====================
    // Create floating background shapes
    function createFloatingShapes() {
        const shapes = [
            { size: 300, top: '10%', left: '10%', delay: 0 },
            { size: 200, top: '60%', right: '15%', delay: -5 },
            { size: 150, bottom: '20%', left: '20%', delay: -10 }
        ];

        shapes.forEach(shape => {
            const div = document.createElement('div');
            div.classList.add('floating-shape');
            div.style.width = shape.size + 'px';
            div.style.height = shape.size + 'px';
            div.style.background = 'rgba(255, 255, 255, 0.1)';
            
            if (shape.top) div.style.top = shape.top;
            if (shape.bottom) div.style.bottom = shape.bottom;
            if (shape.left) div.style.left = shape.left;
            if (shape.right) div.style.right = shape.right;
            if (shape.delay) div.style.animationDelay = shape.delay + 's';
            
            document.body.appendChild(div);
        });
    }

    // Initialize on page load
    createFloatingShapes();

}); // End of DOMContentLoaded