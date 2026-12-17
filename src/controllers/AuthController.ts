// Import the express module and its types
import express, {type Express, type Request, type Response} from 'express';

// Create an instance of the Express application
const router = express.Router();

// Principal router GET
router.get('/', (req: Request, res: Response) => {
    res.send('Hello world!');
});

// Export the router to be used in other parts of the application
export default router;