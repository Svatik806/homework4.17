const API_KEY = '54109361-9d03c115fb9e88c7fbfa22b1f';
const BASE_URL = 'https://pixabay.com/api/';

const gallery = document.getElementById('gallery');
const loadMoreBtn = document.getElementById('loadMoreBtn');

let page = 1;
const perPage = 9;

// Збереження сторінки
const savedPage = localStorage.getItem('page');
if (savedPage) {
  page = Number(savedPage);
}

async function fetchImages() {
  const url = `${BASE_URL}?key=${API_KEY}&editors_choice=true&image_type=photo&page=${page}&per_page=${perPage}`;

  const response = await fetch(url);
  const data = await response.json();

  renderImages(data.hits);
}

function renderImages(images) {
  images.forEach(image => {
    const img = document.createElement('img');
    img.src = image.webformatURL;
    img.alt = image.tags;
    gallery.appendChild(img);
  });
}

loadMoreBtn.addEventListener('click', () => {
  page++;
  localStorage.setItem('page', page);
  fetchImages();
});

// Початкове завантаження
fetchImages();
