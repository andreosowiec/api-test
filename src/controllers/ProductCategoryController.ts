// Import the express module and its types
import express, {type Express, type Request, type Response} from 'express';
// Import the ProductCategory entity and the AppDataSource for database operations
import { ProductCategory } from '../entity/ProductCategory';
import { AppDataSource } from '../data-source';

// Create an instance of the Express application
const router = express.Router();

// Router to list the product categories.
// Address to access API from external app with method GET: http://localhost:3000/product-categories
router.get('/product-categories', async (req: Request, res: Response) => {
    
    try {
        // Get the repository from the entity ProductCategory.
        const productCategoryRepository = AppDataSource.getRepository(ProductCategory);

        // Recover all product categoires from database.
        const productCategory = await productCategoryRepository.find();

        // Return the product categories as a response.
        res.status(200).json(productCategory)
        return;
        
    } catch(error) {
        res.status(500).json({ message: 'Internal server error' });
        return;
    }
});

// Router to register the product categories.
// Address to access API from external app with method POST: http://localhost:3000/product-categories
router.post('/product-categories', async (req: Request, res: Response) => {
    
    console.log(req.body); // Log the request body for debugging purposes

    try {
        // Extract the data from the request body
        var data = req.body;

        const productCategoryRepository = AppDataSource.getRepository(ProductCategory);
    
        // Create a new product category instance and save it to the database
        const newProductCategory = productCategoryRepository.create(data);

        // Save the new product category to the database
        await productCategoryRepository.save(newProductCategory);
        res.status(201).json({ 
            message: 'Product category created successfully', 
            productCategory: newProductCategory 
        });

    } catch (error) {
        console.error('Error fetching categories:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Export the router to be used in other parts of the application
export default router;