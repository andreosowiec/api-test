// Import the express module and its types
import express, {type Express, type Request, type Response} from 'express';
// Import the ProductSituations entity and the AppDataSource for database operations
import { ProductSituation } from '../entity/ProductSituations';
import { AppDataSource } from '../data-source';

// Create an instance of the Express application
const router = express.Router();

// Router to list the product situations.
// Address to access API from external app with method GET: http://localhost:3000/product-situations
router.get('/product-situations', async (req: Request, res: Response) => {
    
    try {
        // Get the repository from the entity ProductSituation.
        const productSituationRepository = AppDataSource.getRepository(ProductSituation);

        // Recover all product situations from database.
        const productSituation = await productSituationRepository.find();

        // Return the product situations as a response.
        res.status(200).json(productSituation)
        return;

    } catch(error) {
        res.status(500).json({ message: 'Internal server error' });
        return;
    }
});

// Router to view details from a register.
// Address to access API from external app with method GET: http://localhost:3000/product-situations/:id
router.get('/product-situations/:id', async (req: Request, res: Response) => {
    
    try {

        // Get the ID from product-situation from request parameters.
        const id = Number(req.params.id);

        if (Number.isNaN(id)) {
            res.status(400).json({
                message: 'Invalid ID.'
            })
            return;
        }

        // Get the repository from the entity Situation.
        const productSituationRepository = AppDataSource.getRepository(ProductSituation);

        // Search the situation on database from ID.
        const productSituation = await productSituationRepository.findOneBy({ id });

        // Verify if the situation was found.
        if(!productSituation){
            res.status(404).json({
                message: 'Situation of the product was NOT found.'
            })
            return;
        }

        // Return the spoted situation.
        res.status(200).json(productSituation);
        return;


    } catch (error) {
        // Return error if has failed.
        res.status(500).json({ message: 'Internal server error' });
        return;
    }
});

// Router to register the product situations.
// Address to access API from external app with method POST: http://localhost:3000/product-situations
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