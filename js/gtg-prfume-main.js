const carouselImages = [
    "./assets/cor-per-1.png", // Image 1 (Index 0)
    "./assets/cor-per-2.png", // Image 2 (Index 1)
    "./assets/cor-per-3.png", // Image 3 (Index 2)
    "./assets/cor-per-4.png"  // Image 4 (Index 3)
];

let currentIndex = 0;
let planType = 'single';

/* --- CAROUSEL LOGIC --- */
function updateCarousel() {
    const mainImg = document.getElementById('mainImg');
    
    // Set Main Image
    if (carouselImages[currentIndex]) {
        mainImg.src = carouselImages[currentIndex];
    }
    
    // Update Dots (All 4)
    const dots = document.querySelectorAll('.p-dot');
    dots.forEach((d, i) => {
        d.classList.toggle('active', i === currentIndex);
    });

    // Update Thumbnails Grid (All 4)
    const gridItems = document.querySelectorAll('.p-grid-item');
    gridItems.forEach((item, i) => {
        item.classList.toggle('active', i === currentIndex);
    });
}

function slide(direction) {
    currentIndex += direction;
    const totalImages = 4;
    
    if (currentIndex >= totalImages) currentIndex = 0;
    if (currentIndex < 0) currentIndex = totalImages - 1;
    
    updateCarousel();
}

function jumpTo(index) {
    currentIndex = index;
    updateCarousel();
}

/* --- SUBSCRIPTION & CART LOGIC --- */
function selectPlan(type) {
    planType = type;
    
    document.getElementById('opt-single').classList.toggle('active', type === 'single');
    document.getElementById('opt-double').classList.toggle('active', type === 'double');
    
    refreshBtn();
}

function refreshBtn() {
    const btn = document.getElementById('cartBtn');
    let url = "https://dummylink";
    
    if (planType === 'single') {
        const scent = document.querySelector('input[name="scent_single"]:checked').value;
        url += `plan=single&scent=${scent}`;
    } else {
        const s1 = document.querySelector('input[name="scent_d1"]:checked').value;
        const s2 = document.querySelector('input[name="scent_d2"]:checked').value;
        url += `plan=double&scent1=${s1}&scent2=${s2}`;
    }

    // Set Button Name
    btn.innerText = "Add to Cart";
    // Set dynamic URL
    btn.href = url;
    
    // Console log for testing
    console.log("Cart Link Updated:", url);
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    updateCarousel();
    refreshBtn();
});