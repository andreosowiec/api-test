// Import the express module and its types
import express from 'express';

// Import the dotenv module to load environment variables
import dotenv from 'dotenv';

// Load environment variables from the .env file
dotenv.config(); 

// Create an instance of the Express application
const app = express();
const port = process.env.PORT || 3000; // Use the PORT from environment variables or default to 3000

// Import the AppDataSource from the data-source file
import { AppDataSource } from './data-source';

// Initialize the database connection
AppDataSource.initialize()
    .then(() => {
        console.log('Data Source has been initialized!');
    })
    .catch((err) => {
        console.error('Error during Data Source initialization:', err);
    });

// Import the routers from the controllers directory
import AuthController from './controllers/AuthController';
import SituationsController from './controllers/SituationsController';
import ProductCategoryController from './controllers/ProductCategoryController';
import ProductSituationController from './controllers/ProductSituationController';

// Middleware to parse incoming JSON requests
app.use(express.json());


// Use the imported routers in the Express application
app.use('/', AuthController);
app.use('/', SituationsController);
app.use('/', ProductCategoryController);
app.use('/', ProductSituationController);

// Start the server and listen on the specified port
app.listen(port, () => {
    console.log(`Server was initialized on port ${port}, http://localhost:${port} `)
});