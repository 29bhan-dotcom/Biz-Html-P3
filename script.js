document.addEventListener('DOMContentLoaded', () => {
    // --- Drinks Page Slideshow Logic ---
    const drinkSlides = document.querySelectorAll('.drinks-slideshow-container .drink-slide');
    const dots = document.querySelectorAll('.slideshow-nav-dots .dot');
    let currentDrinkSlideIndex = 0;
    let drinksSlideshowInterval;

    function showDrinkSlide(index) {
        drinkSlides.forEach((slide, i) => {
            slide.classList.remove('active');
            if(dots[i]) dots[i].classList.remove('active');
        });
        
        if(drinkSlides[index]) drinkSlides[index].classList.add('active');
        if(dots[index]) dots[index].classList.add('active');
        
        currentDrinkSlideIndex = index;
    }

    function nextDrinkSlide() {
        currentDrinkSlideIndex = (currentDrinkSlideIndex + 1) % drinkSlides.length;
        showDrinkSlide(currentDrinkSlideIndex);
    }

    function startDrinksSlideshow() {
        if (drinkSlides.length > 1) {
            // Clear any existing interval first to prevent them from stacking up and speeding up
            clearInterval(drinksSlideshowInterval); 
            drinksSlideshowInterval = setInterval(nextDrinkSlide, 5000); // Change slide every 5 seconds
        }
    }

    function stopDrinksSlideshow() {
        clearInterval(drinksSlideshowInterval);
    }

    // Initialize drinks slideshow if on the drinks page
    if (drinkSlides.length > 0) {
        showDrinkSlide(0); // Show the first slide initially
        startDrinksSlideshow();

        // Event listeners for dots (This handles clicks if you remove onclick from HTML)
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                stopDrinksSlideshow();
                showDrinkSlide(index);
                startDrinksSlideshow();
            });
        });
    }

    // This function is for the onclick event on the dots in drinks.html
    // We attach it to 'window' so it can be called directly from your HTML file
    window.currentSlide = function(n) {
        let slideIndex = n - 1; // Adjust to 0-based index

        if (slideIndex >= drinkSlides.length) slideIndex = 0;
        if (slideIndex < 0) slideIndex = drinkSlides.length - 1;

        // Stop the current timer, change the slide, and restart the timer
        stopDrinksSlideshow();
        showDrinkSlide(slideIndex);
        startDrinksSlideshow();
    };

    // --- Index Page Slideshow (CSS Animation Only) ---
    // The main index.html slideshow is handled purely by CSS animations.
    // No JavaScript is needed for its sliding effect as implemented in style.css.
});