// Import the express module and its types
import express, {type Express, type Request, type Response} from 'express';
// Import the Situation entity and the AppDataSource for database operations
import { Situation } from '../entity/Situation';
import { AppDataSource } from '../data-source';

// Create an instance of the Express application
const router = express.Router();

// Principal router GET
router.get('/situations', async (req: Request, res: Response) => {

    try {
        const situationRepository = AppDataSource.getRepository(Situation);

        // Create a new situation instance and save it to the database
        const newSituation = situationRepository.create({
            nameSituation: 'New Situation',
        });

        // Save the new situation to the database
        await situationRepository.save(newSituation);
        res.status(201).json({ 
            message: 'Situation created successfully', 
            situation: newSituation });

    }catch (error) {
        console.error('Error fetching situations:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Export the router to be used in other parts of the application
export default router;