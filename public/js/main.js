// main.js

// Handle drag and drop functionality
let dropArea = document.getElementById('drop-area');
let fileInput = document.getElementById('plantImage');

dropArea.addEventListener('dragover', (event) => {
    event.preventDefault();
    dropArea.classList.add('hover');
});

dropArea.addEventListener('dragleave', () => {
    dropArea.classList.remove('hover');
});

dropArea.addEventListener('drop', (event) => {
    event.preventDefault();
    dropArea.classList.remove('hover');
    const files = event.dataTransfer.files;
    if (files.length) {
        fileInput.files = files;
    }
});
