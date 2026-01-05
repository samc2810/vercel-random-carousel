document.addEventListener('DOMContentLoaded', () => {
    const carouselTrack = document.querySelector('.carousel-track');
    const imageUrls = [];
    const numberOfImages = 10;
    const slideDelay = 30000; // 30 seconds
    const fullscreenBtn = document.getElementById('fullscreen-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const carouselContainer = document.querySelector('.carousel-container');

    let currentIndex = 0;
    let slideInterval;

    // Function to fetch a random image URL from picsum.photos
    function getRandomImageUrl() {
        // picsum.photos provides random images with specified dimensions
        // Using a seed to get consistent "random" images if needed, but here we want truly random
        const width = 1920; // Increased resolution for larger view
        const height = 1080;
        return `https://picsum.photos/${width}/${height}?random=${Math.random()}`;
    }

    // Populate imageUrls array
    for (let i = 0; i < numberOfImages; i++) {
        imageUrls.push(getRandomImageUrl());
    }

    // Load images into the carousel
    function loadImages() {
        imageUrls.forEach((url, index) => {
            const slide = document.createElement('div');
            slide.classList.add('carousel-slide');
            if (index === 0) {
                slide.classList.add('active');
            }
            const img = document.createElement('img');
            img.src = url;
            img.alt = 'Random Image';
            slide.appendChild(img);
            carouselTrack.appendChild(slide);
        });
    }

    // Function to update carousel display (Fade effect)
    function updateCarousel() {
        const slides = document.querySelectorAll('.carousel-slide');
        slides.forEach((slide, index) => {
            if (index === currentIndex) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });
    }

    // Function to show the next slide
    function nextSlide() {
        currentIndex = (currentIndex + 1) % numberOfImages;
        updateCarousel();
        resetInterval();
    }

    // Function to show the previous slide
    function prevSlide() {
        currentIndex = (currentIndex - 1 + numberOfImages) % numberOfImages;
        updateCarousel();
        resetInterval();
    }

    function resetInterval() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, slideDelay);
    }

    // Event Listeners
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // Mouse movement logic for button visibility
    carouselContainer.addEventListener('mousemove', (e) => {
        const rect = carouselContainer.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const width = rect.width;
        
        // Show Prev button if in left 30%
        if (x < width * 0.3) {
            prevBtn.classList.add('visible');
        } else {
            prevBtn.classList.remove('visible');
        }

        // Show Next button if in right 30%
        if (x > width * 0.7) {
            nextBtn.classList.add('visible');
        } else {
            nextBtn.classList.remove('visible');
        }
    });

    // Hide buttons when mouse leaves the container
    carouselContainer.addEventListener('mouseleave', () => {
        prevBtn.classList.remove('visible');
        nextBtn.classList.remove('visible');
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            nextSlide();
        } else if (e.key === 'ArrowLeft') {
            prevSlide();
        }
    });

    // Fullscreen toggle function
    function toggleFullScreen() {
        if (!document.fullscreenElement) {
            if (carouselContainer.requestFullscreen) {
                carouselContainer.requestFullscreen();
            } else if (carouselContainer.mozRequestFullScreen) { /* Firefox */
                carouselContainer.mozRequestFullScreen();
            } else if (carouselContainer.webkitRequestFullscreen) { /* Chrome, Safari and Opera */
                carouselContainer.webkitRequestFullscreen();
            } else if (carouselContainer.msRequestFullscreen) { /* IE/Edge */
                carouselContainer.msRequestFullscreen();
            }
            fullscreenBtn.textContent = 'Exit Full Screen';
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            } else if (document.mozCancelFullScreen) { /* Firefox */
                document.mozCancelFullScreen();
            } else if (document.webkitExitFullscreen) { /* Chrome, Safari and Opera */
                document.webkitExitFullscreen();
            } else if (document.msExitFullscreen) { /* IE/Edge */
                document.msExitFullscreen();
            }
            fullscreenBtn.textContent = 'Full Screen';
        }
    }
    
    // Update button text if fullscreen is exited via Escape key
    document.addEventListener('fullscreenchange', () => {
         if (!document.fullscreenElement) {
            fullscreenBtn.textContent = 'Full Screen';
         } else {
             fullscreenBtn.textContent = 'Exit Full Screen';
         }
    });

    fullscreenBtn.addEventListener('click', toggleFullScreen);

    // Initialize carousel
    loadImages();
    if (numberOfImages > 1) {
        slideInterval = setInterval(nextSlide, slideDelay);
    }
    
    // Resize listener is less critical for fade but good to keep if we add more responsive logic later
    // Removing the transform update logic from it though
    window.addEventListener('resize', () => {}); 
});
