// script.js

const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('plantImage');

// Prevent default drag behaviors
['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    dropZone.addEventListener(eventName, preventDefaults, false);    
    document.body.addEventListener(eventName, preventDefaults, false); 
});

// Highlight drop area when item is dragged over it
['dragenter', 'dragover'].forEach(eventName => {
    dropZone.addEventListener(eventName, highlight, false);
});

// Unhighlight drop area when item is dragged away
['dragleave', 'drop'].forEach(eventName => {
    dropZone.addEventListener(eventName, unhighlight, false);
});

// Handle dropped files
dropZone.addEventListener('drop', handleDrop, false);

// Functions
function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

function highlight() {
    dropZone.classList.add('hover');
}

function unhighlight() {
    dropZone.classList.remove('hover');
}

function handleDrop(e) {
    const dt = e.dataTransfer;
    const files = dt.files;
    handleFiles(files);
}

// Show the image preview
function handleFiles(files) {
    const file = files[0]; // Get the first file
    if (file && file.type.startsWith('image/')) {
        const img = document.createElement('img');
        img.src = URL.createObjectURL(file);
        img.classList.add('preview-image');
        dropZone.innerHTML = ''; // Clear the drop zone
        dropZone.appendChild(img); // Add the image preview
        fileInput.files = files; // Set the file input's files
    } else {
        alert('Please upload a valid image file.');
    }
}

// Handle button click
document.getElementById('uploadBtn').addEventListener('click', function() {
    if (fileInput.files.length === 0) {
        alert('Please upload an image before proceeding.');
    } else {
        // Submit the form
        const formData = new FormData();
        formData.append('plantImage', fileInput.files[0]);

        // Use fetch to send the image
        fetch('/identify', {
            method: 'POST',
            body: formData,
        })
        .then(response => response.text())
        .then(data => {
            // Redirect or handle the response as needed
            window.location.href = '/result'; // Redirect to results page
        })
        .catch(error => {
            console.error('Error uploading image:', error);
        });
    }
});
