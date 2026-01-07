const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');

let images = [];
let filteredImages = [];
let currentIndex = 0;
let currentCategory = 'nature';

// Use different unique seeds for each category
const categoryImages = {
    nature: [
        'https://picsum.photos/id/1018/600/400',
        'https://picsum.photos/id/1043/600/400',
        'https://picsum.photos/id/1050/600/400',

          'https://images.unsplash.com/photo-1501785888041-af3ef285b470',
        'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
        'https://images.unsplash.com/photo-1469474968028-56623f02e42e',
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e'
    ],
    animals: [
        'https://picsum.photos/id/237/600/400',
        'https://picsum.photos/id/219/600/400',
        'https://picsum.photos/id/433/600/400',
        'https://picsum.photos/id/593/600/400',
        'https://picsum.photos/id/659/600/400'

        
    ],
    tech: [
        'https://picsum.photos/id/180/600/400',
        'https://picsum.photos/id/320/600/400',
        'https://images.unsplash.com/photo-1519389950473-47ba0277781c',
        'https://images.unsplash.com/photo-1504384308090-c894fdcc538d',
        'https://images.unsplash.com/photo-1518770660439-4636190af475'
    ],
    food: [
        'https://picsum.photos/id/1080/600/400',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836',
  

  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c',
        'https://images.unsplash.com/photo-1490645935967-10de6ba17061',
  
]

};

// Load images based on category
function fetchImages(category = 'nature') {
    images = categoryImages[category].map((url, index) => ({
        url: url,
        alt: `${category} image ${index + 1}`,
        category: category
    }));
    filteredImages = [...images];
    displayImages(filteredImages);
}

function displayImages(imgArray) {
    gallery.innerHTML = '';
    imgArray.forEach((img, index) => {
        const imageElement = document.createElement('img');
        imageElement.src = img.url;
        imageElement.alt = img.alt;
        imageElement.addEventListener('click', () => openLightbox(index, imgArray));
        gallery.appendChild(imageElement);
    });
}

function openLightbox(index, imgArray) {
    currentIndex = index;
    filteredImages = imgArray;
    lightbox.style.display = 'flex';
    lightboxImg.src = filteredImages[index].url;
}

function closeLightbox() {
    lightbox.style.display = 'none';
}

function showPrev() {
    currentIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    lightboxImg.src = filteredImages[currentIndex].url;
}

function showNext() {
    currentIndex = (currentIndex + 1) % filteredImages.length;
    lightboxImg.src = filteredImages[currentIndex].url;
}

// Event Listeners
closeBtn.addEventListener('click', closeLightbox);
prevBtn.addEventListener('click', showPrev);
nextBtn.addEventListener('click', showNext);

searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim().toLowerCase();
    if(categoryImages[query]) {
        fetchImages(query);
        filterButtons.forEach(b => b.classList.remove('active'));
        document.querySelector(`.filter-btn[data-category="${query}"]`)?.classList.add('active');
    } else {
        alert('Category not found. Choose Nature, Animals, Tech, or Food.');
    }
});

// Filter buttons
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.category;
        fetchImages(currentCategory);
    });
});

// Load default category
fetchImages(currentCategory);
