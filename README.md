Plant Identification and AI Assistant
Overview

The Plant Identification and AI Assistant is a web-based application that allows users to identify plants from images and access detailed information about them. It uses a deep learning model for plant classification, retrieves plant details from Wikipedia, and includes a multilingual AI chatbot to answer plant-related questions. Additionally, the application renders a 3D model of the identified plant for enhanced visualization.

Features

Plant Identification: Upload an image to identify the plant name and scientific name.

Information Retrieval: Fetch plant details such as scientific classification, IUCN status, and general description using the Wikipedia API.

Multilingual Chatbot: Ask plant-related questions in multiple languages, powered by the Google Gemini API.

3D Plant Visualization: View a 3D model of the identified plant for better understanding.

Responsive Web Interface: User-friendly design accessible across devices.

Technologies Used
Backend

Python: Core programming language for the plant classification model.

Flask: Backend web framework to serve the model and handle API requests.

ResNet50: Transfer learning model used for plant classification, trained on the Plant@Net300K dataset.

Wikipedia API: For fetching plant information.

Google Gemini API: For multilingual chatbot functionality.

Frontend

HTML, CSS, JavaScript

EJS: Template rendering.

Three.js: For rendering 3D plant models.
