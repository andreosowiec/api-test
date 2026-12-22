// Import the express module and its types
import express, {type Express, type Request, type Response} from 'express';
// Import the ProductSituations entity and the AppDataSource for database operations
import { ProductSituation } from '../entity/ProductSituations';
import { AppDataSource } from '../data-source';

// Create an instance of the Express application
const router = express.Router();

router.post('/product-situations', async (req: Request, res: Response) => {
    
    console.log(req.body); // Log the request body for debugging purposes

    try {
        // Extract the data from the request body
        var data = req.body;

        const productSituationRepository = AppDataSource.getRepository(ProductSituation);
    
        // Create a new product situation instance and save it to the database
        const newProductSituation = productSituationRepository.create(data);

        // Save the new product situation to the database
        await productSituationRepository.save(newProductSituation);
        res.status(201).json({ 
            message: 'Product situation created successfully', 
            productSituation: newProductSituation 
        });

    } catch (error) {
        console.error('Error fetching situations:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Export the router to be used in other parts of the application
export default router;