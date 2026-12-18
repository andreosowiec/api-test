import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class CreateProductsTable1797602845294 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(new Table ({
            name: "products",
            columns: [
                {
                    name: "id",
                    type: "int",
                    isPrimary: true,
                    isGenerated: true,
                    generationStrategy: "increment"
                },
                {
                    name: "name",
                    type: "varchar",
                    isUnique: true
                },
                {
                    name: "productCategoryId",
                    type: "int",
                    isUnique: true
                },
                {
                    name: "productSituationId",
                    type: "int",
                    isUnique: true
                },
                {
                    name: "createdAt",
                    type: "timestamp",
                    default: "CURRENT_TIMESTAMP"
                },
                {
                    name: "updatedAt",
                    type: "timestamp",
                    default: "CURRENT_TIMESTAMP",
                    onUpdate: "CURRENT_TIMESTAMP"
                }
            ]
        }));

        // Create a foreign key constraint for the productCategoryId column
                await queryRunner.createForeignKey(
                    "products",
                    new TableForeignKey({
                        columnNames: ["productCategoryId"],
                        referencedColumnNames: ["id"],
                        referencedTableName: "product_categories",
                        onDelete: "CASCADE"
                    })
                );
        // Create a foreign key constraint for the productSituationId column
                await queryRunner.createForeignKey(
                    "products",
                    new TableForeignKey({
                        columnNames: ["productSituationId"],
                        referencedColumnNames: ["id"],
                        referencedTableName: "product_situations",
                        onDelete: "CASCADE"
                    })
                );
    };

    public async down(queryRunner: QueryRunner): Promise<void> {
        // Drop the foreign key constraint before dropping the table
        const table = await queryRunner.getTable("products");
        const foreignKey = table!.foreignKeys.find(
            (fk) => fk.columnNames.indexOf("productCategoryId") !== -1);
        if (foreignKey) {
            await queryRunner.dropForeignKey("products", foreignKey);
        };
        
        const foreignKey2 = table!.foreignKeys.find(
            (fk) => fk.columnNames.indexOf("productSituationId") !== -1);
        if (foreignKey2) {
            await queryRunner.dropForeignKey("products", foreignKey2);
        };

        // Drop the products table
        await queryRunner.dropTable("products");
    };

};
