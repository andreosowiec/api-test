// Import the express module and its types
import express, {type Express, type Request, type Response} from 'express';
// Import the Situation entity and the AppDataSource for database operations
import { Situation } from '../entity/Situation';
import { AppDataSource } from '../data-source';

// Create an instance of the Express application
const router = express.Router();

// Router to list the situations.
// Address to access API from external app with method GET: http://localhost:3000/situations 
router.get('/situations', async (req: Request, res: Response) => {
    try {
        // Get the repository from the entity Situation.
        const situationRepository = AppDataSource.getRepository(Situation);

        // Recover all situations from database.
        const situations = await situationRepository.find();

        // Return the situations as a response.
        res.status(200).json(situations)
        return;

    } catch(error) {
        // Return error if has failed.
        res.status(500).json({ message: 'Internal server error' });
        return;
    }
});


// Router to register the situations.
// Address to access API from external app with method POST: http://localhost:3000/situations
router.post('/situations', async (req: Request, res: Response) => {
    
    console.log(req.body); // Log the request body for debugging purposes

    try {
        // Extract the data from the request body
        var data = req.body;

        const situationRepository = AppDataSource.getRepository(Situation);

        // Create a new situation instance and save it to the database
        const newSituation = situationRepository.create(data);

        // Save the new situation to the database
        await situationRepository.save(newSituation);
        res.status(201).json({ 
            message: 'Situation created successfully', 
            situation: newSituation });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Export the router to be used in other parts of the application
export default router;