// public/js/3dmodelrender.js

// Your Sketchfab API token
const API_TOKEN = '0902728e93c54ba18fb757e85878dea7';

// Function to fetch and display the 3D model
async function searchAndDisplayModel(commonName) {
  const modelContainer = document.getElementById('model-container');

  if (!commonName) {
    modelContainer.innerHTML = `<p>No common name provided. Cannot load model.</p>`;
    return;
  }

  const url = `https://api.sketchfab.com/v3/search?type=models&q=${encodeURIComponent(commonName)}&downloadable=true`;

  try {
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${API_TOKEN}`,
      },
    });

    const data = await response.json();

    if (data.results.length > 0) {
      const modelID = data.results[0].uid; // Use the first result's model ID
      embedModel(modelID);
    } else {
      modelContainer.innerHTML = `<p>No 3D models found for "${commonName}".</p>`;
    }
  } catch (error) {
    console.error('Error fetching model:', error);
    modelContainer.innerHTML = `<p>Error loading model. Please try again.</p>`;
  }
}

// Function to embed the 3D model using an iframe
function embedModel(modelID) {
  const modelContainer = document.getElementById('model-container');
  modelContainer.innerHTML = `
    <iframe
      width="800"
      height="500"
      src="https://sketchfab.com/models/${modelID}/embed"
      frameborder="0"
      allowfullscreen
      allow="autoplay; fullscreen; vr">
    </iframe>
  `;
}

// Extract the common name from the DOM and trigger model rendering
window.addEventListener('DOMContentLoaded', () => {
  const commonName = document.getElementById('common-name').textContent.trim();
  searchAndDisplayModel(commonName);
});
