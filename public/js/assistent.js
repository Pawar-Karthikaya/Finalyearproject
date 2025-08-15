const url = "http://127.0.0.1:5000/process"; // Adjust this if the server is hosted remotely
const md = new markdownit(); // Initialize Markdown-it

document.getElementById("sendButton").addEventListener("click", assistent);

function assistent() {
    const lang = document.getElementById("languageForm").value;
    const query = document.getElementById("query").value.trim();

    // Check if the query is not empty
    if (!query) return;

    // Create a message for the user's query
    const userMessageElement = document.createElement("div");
    userMessageElement.classList.add("message", "user-message");
    userMessageElement.textContent = query; // Display user's query as plain text
    document.getElementById("messages").appendChild(userMessageElement);

    // Clear the input field
    document.getElementById("query").value = "";

    // Auto-scroll to the bottom of the messages container
    const messagesContainer = document.getElementById("messages");
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Define the data to send in the request
    const data = {
        language: lang,
        query: query
    };

    // Send a POST request with JSON data
    fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        console.log("Response from server:", data);
        // Create a message for the bot's response
        const botMessageElement = document.createElement("div");
        botMessageElement.classList.add("message", "bot-message");
        
        // Convert Markdown to HTML and set it as innerHTML
        botMessageElement.innerHTML = md.render(data.data || "No response from server."); // Adjust based on your server's response
        messagesContainer.appendChild(botMessageElement);
        
        // Auto-scroll after bot response
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    })
    .catch(error => {
        console.error("Failed to connect:", error);
        // Show an error message
        const errorMessageElement = document.createElement("div");
        errorMessageElement.classList.add("message", "bot-message");
        errorMessageElement.textContent = "Error: Unable to connect to the server.";
        messagesContainer.appendChild(errorMessageElement);
        // Clear the input field on error
        document.getElementById("query").value = "";
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    });
}
