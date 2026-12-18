// Import the express module and its types
import express, {type Express, type Request, type Response} from 'express';
// Import the ProductCategory entity and the AppDataSource for database operations
import { ProductCategory } from '../entity/ProductCategory';
import { AppDataSource } from '../data-source';

// Create an instance of the Express application
const router = express.Router();

// Export the router to be used in other parts of the application
export default router;