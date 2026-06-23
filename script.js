document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Ambient Cursor-Reactive Shape Blur
    const blob = document.querySelector('.blur-shape');
    
    // Check if device supports hover (typically false on mobile)
    const isTouchDevice = (('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (navigator.msMaxTouchPoints > 0));

    if (!isTouchDevice && blob) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let blobX = mouseX;
        let blobY = mouseY;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateBlob() {
            // Smooth lag factor
            const lag = 0.05;
            blobX += (mouseX - blobX) * lag;
            blobY += (mouseY - blobY) * lag;

            blob.style.transform = `translate(calc(${blobX}px - 50%), calc(${blobY}px - 50%))`;
            requestAnimationFrame(animateBlob);
        }
        
        animateBlob();
    } else if (blob) {
        // Disable tracking on mobile, place in center or hide
        blob.style.top = '50%';
        blob.style.left = '50%';
        blob.style.transform = 'translate(-50%, -50%)';
    }


    // 2. Scroll-Triggered Reveals
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Fire once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));


    // 3. Dynamic B2B Quote Calculator Widget
    const cargoTypeSelect = document.getElementById('cargo-type');
    const weightInput = document.getElementById('weight');
    const distanceInput = document.getElementById('distance');
    const weightValDisplay = document.getElementById('weight-val');
    const distanceValDisplay = document.getElementById('distance-val');
    const totalPriceDisplay = document.getElementById('total-price');
    const quoteForm = document.getElementById('quote-form');

    function calculatePrice() {
        const weight = parseFloat(weightInput.value);
        const distance = parseFloat(distanceInput.value);
        
        // Get multiplier from selected option
        const selectedOption = cargoTypeSelect.options[cargoTypeSelect.selectedIndex];
        const multiplier = parseFloat(selectedOption.getAttribute('data-multiplier'));

        // Update displays
        weightValDisplay.textContent = weight;
        distanceValDisplay.textContent = distance;

        // Base Calculation Formula (Example logic)
        // Base rate: 100 MYR
        // Weight cost: 0.2 MYR per kg
        // Distance cost: 2 MYR per km
        const baseRate = 100;
        const weightCost = weight * 0.2;
        const distanceCost = distance * 2;
        
        const rawTotal = (baseRate + weightCost + distanceCost) * multiplier;
        
        // Format to 2 decimal places
        totalPriceDisplay.textContent = rawTotal.toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    // Attach listeners
    cargoTypeSelect.addEventListener('change', calculatePrice);
    weightInput.addEventListener('input', calculatePrice);
    distanceInput.addEventListener('input', calculatePrice);

    // Initial calculation
    calculatePrice();


    // 4. High-Conversion WhatsApp Link Hook
    quoteForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent page reload

        const cargoType = cargoTypeSelect.options[cargoTypeSelect.selectedIndex].text;
        const weight = weightInput.value;
        const distance = distanceInput.value;
        const estimatedPrice = totalPriceDisplay.textContent;

        // Construct professional WhatsApp message
        const message = `Hello FrigidRoute Team,%0A%0AI would like to lock in a fleet quota. Here are my estimated requirements:%0A%0A📦 *Cargo*: ${cargoType}%0A⚖️ *Weight*: ${weight} kg%0A🛣️ *Distance*: ${distance} km%0A💰 *Estimated Investment*: MYR ${estimatedPrice}%0A%0APlease let me know the next steps.`;

        // Redirect to WhatsApp
        const waNumber = '601111722010'; // Professional contact route
        const waLink = `https://wa.me/${waNumber}?text=${message}`;
        
        window.open(waLink, '_blank');
    });

});
