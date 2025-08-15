const express = require('express');
const multer = require('multer');
const path = require('path');
const identifyRoute = require('./routes/identifyRoute');

const app = express();
const PORT = 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');

// Serve static files from 'public' and 'uploads' directories
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Configure Multer to store uploaded files in 'uploads' directory
const upload = multer({ dest: 'uploads/' });

// Render the index page with input options
app.get('/', (req, res) => {
  res.render('index');
});

// Use he identtify route for image processing
app.use('/identify', upload.single('plantImage'), identifyRoute);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
