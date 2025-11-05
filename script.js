// Image Thumbnail Switching
document.addEventListener('DOMContentLoaded', function() {
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.getElementById('mainImage');
    
    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', function() {
            // Don't do anything if this thumbnail is already active
            if (this.classList.contains('active')) {
                return;
            }
            
            // Remove active class from all thumbnails
            thumbnails.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked thumbnail
            this.classList.add('active');
            
            // Get the new image source
            const newImageSrc = this.getAttribute('data-image');
            
            // Get full path for comparison
            const currentSrc = mainImage.src.split('/').pop();
            const newSrc = newImageSrc;
            
            // If it's the same image, don't do anything
            if (currentSrc === newSrc) {
                return;
            }
            
            // Preload the new image
            const img = new Image();
            img.onload = function() {
                // Fade out current image
                mainImage.style.opacity = '0';
                
                // After fade out, change image and fade in
                setTimeout(function() {
                    mainImage.src = newImageSrc;
                    mainImage.style.opacity = '1';
                }, 150); // Half of the transition duration
            };
            img.src = newImageSrc;
        });
    });
    
    // Quantity Selector
    const decreaseBtn = document.getElementById('decreaseQty');
    const increaseBtn = document.getElementById('increaseQty');
    const quantityInput = document.getElementById('quantity');
    
    decreaseBtn.addEventListener('click', function() {
        let currentValue = parseInt(quantityInput.value);
        if (currentValue > 1) {
            quantityInput.value = currentValue - 1;
        }
    });
    
    increaseBtn.addEventListener('click', function() {
        let currentValue = parseInt(quantityInput.value);
        quantityInput.value = currentValue + 1;
    });
    
    // Size Selection
    const sizeButtons = document.querySelectorAll('.size-btn');
    
    sizeButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove selected class from all size buttons
            sizeButtons.forEach(btn => btn.classList.remove('selected'));
            
            // Add selected class to clicked button
            this.classList.add('selected');
        });
    });
    
    // Add to Cart
    const addToCartBtn = document.querySelector('.add-to-cart-btn');
    
    addToCartBtn.addEventListener('click', function() {
        const selectedSize = document.querySelector('.size-btn.selected').getAttribute('data-size');
        const quantity = quantityInput.value;
        
        // Update cart count badge
        const cartBadge = document.querySelector('.cart-badge');
        const currentCount = parseInt(cartBadge.textContent) || 0;
        const newCount = currentCount + parseInt(quantity);
        cartBadge.textContent = newCount;
        
        // Show feedback (you can customize this)
        alert(`Đã thêm ${quantity} sản phẩm size ${selectedSize} vào giỏ hàng!`);
    });
    
    // Wishlist Toggle
    const wishlistBtn = document.querySelector('.wishlist-btn');
    const wishlistIcon = wishlistBtn.querySelector('i');
    
    wishlistBtn.addEventListener('click', function() {
        if (wishlistIcon.classList.contains('far')) {
            wishlistIcon.classList.remove('far');
            wishlistIcon.classList.add('fas');
            wishlistBtn.style.color = '#e74c3c';
        } else {
            wishlistIcon.classList.remove('fas');
            wishlistIcon.classList.add('far');
            wishlistBtn.style.color = '#666';
        }
    });
    
    // Tab Switching
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(targetTab + '-content').classList.add('active');
        });
    });
    
    // Star Rating Input
    const starRating = document.querySelector('.star-rating-input');
    const stars = starRating.querySelectorAll('span');
    let selectedRating = 0;
    
    stars.forEach((star, index) => {
        star.addEventListener('click', function() {
            selectedRating = index + 1;
            updateStarDisplay();
        });
        
        star.addEventListener('mouseenter', function() {
            highlightStars(index + 1);
        });
    });
    
    starRating.addEventListener('mouseleave', function() {
        updateStarDisplay();
    });
    
    function highlightStars(rating) {
        stars.forEach((star, index) => {
            if (index < rating) {
                star.classList.add('active');
            } else {
                star.classList.remove('active');
            }
        });
    }
    
    function updateStarDisplay() {
        stars.forEach((star, index) => {
            if (index < selectedRating) {
                star.classList.add('active');
            } else {
                star.classList.remove('active');
            }
        });
    }
});

