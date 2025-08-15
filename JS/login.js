const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const app = express();

// MongoDB connection
mongoose.connect('mongodb://localhost:27017', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log("Connected to MongoDB"))
.catch(err => console.error("MongoDB connection error:", err));

// Define the user schema and model to use 'signup' collection
const userSchema = new mongoose.Schema({
    name: String,
    password: String
}, { collection: 'signup' }); // Explicitly set collection name

const User = mongoose.model('User', userSchema); // Model for 'signup' collection

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// Redirect root URL to /login
app.get('/', (req, res) => {
    res.redirect('/login');
});

// Serve the login HTML page
app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'login1.html')); // Ensure the path to login1.html is correct
});

// Serve the homepage HTML page after successful login
app.get('/homepage', (req, res) => {
    res.sendFile(path.join(__dirname, 'homepage.html'));
});

// Handle login form submission
app.post('/login-new', async (req, res) => {
    const { name, password } = req.body;

    console.log("Received login attempt with name:", name, "and password:", password);

    try {
        // Check the 'signup' collection for matching credentials
        const foundUser = await User.findOne({ name: name, password: password });
        
        if (foundUser) {
            // Display a "Login successful" message if the user is found
            res.send(`
                <script>
                    alert("Login successful!");
                    window.location.href = "/homepage"; // Redirect to homepage after login
                </script>
            `);
        } else {
            // Display an error message if credentials do not match
            res.send(`
                <script>
                    alert("Login failed. Incorrect username or password.");
                    window.location.href = "/login";
                </script>
            `);
        }
    } catch (err) {
        console.error("Error during login attempt:", err);
        res.send(`
            <script>
                alert("An error occurred. Please try again later.");
                window.location.href = "/login";
            </script>
        `);
    }
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
