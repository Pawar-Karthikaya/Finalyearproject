const express = require('express');
const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');
require('dotenv').config(); // Load API key from .env

const router = express.Router();

// Store common names temporarily
let commonNamesFor3DModel = [];

// Image upload and identification logic
router.post('/', async (req, res) => {
  const API_KEY = process.env.PLANTNET_API_KEY;
  const PROJECT = 'all';
  const apiEndpoint =`https://my-api.plantnet.org/v2/identify/${PROJECT}?api-key=${API_KEY}`;

  const imagePath = req.file.path;

  // Prepare the form data
  const form = new FormData();
  form.append('images', fs.createReadStream(imagePath));
  form.append('organs', 'leaf'); // Adjust according to the input part

  try {
    const response = await axios.post(apiEndpoint, form, { headers: form.getHeaders() });
    const topTwo = response.data.results.slice(0, 2);

    // Extract common names for 3D model rendering
    commonNamesFor3DModel = topTwo.map((plant) => plant.species.commonNames?.join(' ') || 'N/A');

    const results = topTwo.map((plant) => ({
      commonNames: plant.species.commonNames?.join(', ') || 'N/A',
      scientificName: plant.species.scientificName,
      family: plant.species.family.scientificNameWithoutAuthor,
      score: (plant.score * 100).toFixed(2),
      iucnStatus: plant.iucn?.category || 'Not Available',
    }));

    const imageUrl = `/uploads/${path.basename(imagePath)}`; // Correct image URL
    res.render('result', { results, imageUrl, error: null });
  } catch (error) {
    res.render('result', { results: null, imageUrl: null, error: error.message });
  }
});

// Endpoint to get common names for 3D model rendering
router.get('/common-names', (req, res) => {
  res.json({ commonNames: commonNamesFor3DModel });
});



module.exports = router;