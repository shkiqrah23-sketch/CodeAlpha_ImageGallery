// Get all elements
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");

const closeBtn = document.getElementById("close");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let currentImages = [];
let currentIndex = 0;

// Filter gallery images
filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove("active"));

        // Add active class to clicked button
        button.classList.add("active");

        const filter = button.dataset.filter;

        galleryItems.forEach(item => {
            const category = item.dataset.category;

            if (filter === "all" || category === filter) {
                item.classList.remove("hide");
            } else {
                item.classList.add("hide");
            }
        });
    });
});

// Get currently visible images
function getVisibleImages() {
    return Array.from(galleryItems).filter(item => !item.classList.contains("hide"));
}

// Open lightbox
function openLightbox(item) {
    currentImages = getVisibleImages();
    currentIndex = currentImages.indexOf(item);

    showImage();

    lightbox.classList.add("show");
    document.body.style.overflow = "hidden";
}

// Display image
function showImage() {
    const item = currentImages[currentIndex];

    const img = item.querySelector("img");
    const title = item.querySelector("h3");

    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    lightboxTitle.textContent = title.textContent;
}

// Click on gallery image
galleryItems.forEach(item => {
    item.addEventListener("click", () => {
        openLightbox(item);
    });
});

// Next image
nextBtn.addEventListener("click", () => {
    if (currentImages.length === 0) return;

    currentIndex = (currentIndex + 1) % currentImages.length;
    showImage();
});

// Previous image
prevBtn.addEventListener("click", () => {
    if (currentImages.length === 0) return;

    currentIndex =
        (currentIndex - 1 + currentImages.length) % currentImages.length;

    showImage();
});

// Close lightbox
function closeLightbox() {
    lightbox.classList.remove("show");
    document.body.style.overflow = "auto";
}

closeBtn.addEventListener("click", closeLightbox);

// Close when clicking outside the image
lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard controls
document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("show")) return;

    if (event.key === "ArrowRight") {
        currentIndex = (currentIndex + 1) % currentImages.length;
        showImage();
    }

    if (event.key === "ArrowLeft") {
        currentIndex =
            (currentIndex - 1 + currentImages.length) % currentImages.length;
        showImage();
    }

    if (event.key === "Escape") {
        closeLightbox();
    }
});