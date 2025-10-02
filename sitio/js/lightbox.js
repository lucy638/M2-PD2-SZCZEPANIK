// Lightbox functionality
document.addEventListener('DOMContentLoaded', function() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const galleryImages = document.querySelectorAll('.card .img-wrap img');

    // Add click event to each gallery image
    galleryImages.forEach(function(img) {
        img.addEventListener('click', function() {
            // Set the lightbox image source and alt text
            lightboxImg.src = this.src;
            lightboxImg.alt = this.alt;
            
            // Show the lightbox
            lightbox.classList.add('open');
            
            // Prevent body scroll when lightbox is open
            document.body.style.overflow = 'hidden';
        });
    });

    // Close lightbox when clicking the close button
    lightboxClose.addEventListener('click', function() {
        closeLightbox();
    });

    // Close lightbox when clicking outside the image
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Close lightbox with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.classList.contains('open')) {
            closeLightbox();
        }
    });

    // Function to close the lightbox
    function closeLightbox() {
        lightbox.classList.remove('open');
        document.body.style.overflow = 'auto';
    }
});
