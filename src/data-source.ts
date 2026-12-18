import "reflect-metadata";
import { DataSource } from "typeorm";

// Import the entity classes
import { Situation } from "./entity/Situation";
import { User } from "./entity/User";
import { Product } from "./entity/Products";
import { ProductCategory } from "./entity/ProductCategory";
import { ProductSituation } from "./entity/ProductSituations";

// Import the dotenv module to load environment variables
import dotenv from 'dotenv';

// Load environment variables from the .env file
dotenv.config(); 

const dialect = process.env.DB_DIALECT ?? "postgres";

export const AppDataSource = new DataSource({
    type: dialect as "postgres",
    host: process.env.DB_HOST ?? "localhost",
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5432,
    username: process.env.DB_USERNAME ?? "postgres",
    password: process.env.DB_PASSWORD ?? "3276",
    database: process.env.DB_NAME ?? "apitest",
    synchronize: false, // Is false to avoid conflict with migrations
    logging: true,
    entities: [User, Situation, Product, ProductCategory, ProductSituation],
    subscribers: [],
    migrations: [__dirname + "/migration/*.js"],
});
