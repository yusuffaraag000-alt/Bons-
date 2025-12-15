// Simple image slider
let currentIndex = 0;
const images = document.querySelectorAll('.slider-img');

function showNextImage() {
  images[currentIndex].classList.remove('active');
  currentIndex = (currentIndex + 1) % images.length;
  images[currentIndex].classList.add('active');
}

// Change image every 3 seconds
setInterval(showNextImage, 3000);

// Enter button click
document.getElementById('enterSite').addEventListener('click', () => {
  window.location.href = "main.html"; // Replace with your main site page
});
