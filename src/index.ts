// Import the express module and its types
import express from 'express';

// Create an instance of the Express application
const app = express();
const port = 3000;

// Import the login router from the controllers directory
import login from './controllers/login';

// Use the login router for the root path
app.use('/', login);

// Start the server and listen on the specified port
app.listen(port, () => {
    console.log(`Server was initialized on port ${port}, http://localhost:${port} `)
});