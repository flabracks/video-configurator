const video = document.getElementById('video');

let selectedModel = 'EPP';
let selectedSize = 'M';

// Handle model buttons
document.querySelectorAll('[data-model]').forEach(button => {
  button.addEventListener('click', () => {
    selectedModel = button.dataset.model;
    setActive(button, '[data-model]');
    updateVideo();
  });
});

// Handle size buttons
document.querySelectorAll('[data-size]').forEach(button => {
  button.addEventListener('click', () => {
    selectedSize = button.dataset.size;
    setActive(button, '[data-size]');
    updateVideo();
  });
});

function setActive(activeButton, selector) {
  document.querySelectorAll(selector).forEach(btn => {
    btn.classList.remove('active');
  });
  activeButton.classList.add('active');
}

function updateVideo() {
  const filename = `${selectedModel}_${selectedSize}.mp4`;
  video.src = `videos/${filename}`;
  video.load();
}

// Set default active buttons
document.querySelector('[data-model="EPP"]').classList.add('active');
document.querySelector('[data-size="M"]').classList.add('active');

// Load default video
updateVideo();
