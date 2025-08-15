const API_TOKEN = '0902728e93c54ba18fb757e85878dea7'; // Replace with your Sketchfab API token


const query = 'Mango Tree'; // E.g., "Mango Tree"

async function searchModel(query) {
    const url = `https://api.sketchfab.com/v3/search?type=models&q=${encodeURIComponent(query)}`;

    const response = await fetch(url, {
        headers: {
            Authorization: `Bearer ${API_TOKEN}`
        }
    });
    const data = await response.json();
    return data.results; // Returns an array of models
}

async function getModelDetails(modelID) {
    const url = `https://api.sketchfab.com/v3/models/${modelID}`;

    const response = await fetch(url, {
        headers: {
            Authorization: `Bearer ${API_TOKEN}`
        }
    });
    const modelDetails = await response.json();
    return modelDetails;
}

async function getDownloadLink(modelID) {
    const modelDetails = await getModelDetails(modelID);

    // Log the model details for debugging
    console.log('Model Details:', modelDetails);

    if (modelDetails.downloadable) {
        // Check if download links are available in different formats
        if (modelDetails.gltf && modelDetails.gltf.download) {
            return modelDetails.gltf.download; // Example for GLTF format
        } else {
            throw new Error('No downloadable formats available for this model');
        }
    } else {
        throw new Error('Model is not downloadable');
    }
}

async function downloadModel(modelID) {
    try {
        const downloadUrl = await getDownloadLink(modelID);

        const a = document.createElement('a');
        a.href = downloadUrl;
        a.download = 'model.gltf'; // Specify a filename
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    } catch (error) {
        console.error('Error downloading model:', error.message);
        // Provide user feedback if the model is not downloadable
        alert(`Failed to download model: ${error.message}`);
    }
}

async function searchAndDownloadModel(query) {
    const models = await searchModel(query);
    if (models.length > 0) {
        const modelID = models[0].uid; // Get the first model's UID
        await downloadModel(modelID);
    } else {
        console.log('No models found for your search.');
    }
}

// Example usage
searchAndDownloadModel('Mango Tree');
