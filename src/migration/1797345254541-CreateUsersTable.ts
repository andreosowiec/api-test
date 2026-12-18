import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class CreateUsersTable1797345254541 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(new Table({
            name: "users",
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
                },
                {
                    name: "email",
                    type: "varchar",
                    isUnique: true
                },
                {
                    name: "situationId",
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

        // Create a foreign key constraint for the situationId column
        await queryRunner.createForeignKey(
            "users",
            new TableForeignKey({
                columnNames: ["situationId"],
                referencedColumnNames: ["id"],
                referencedTableName: "situations",
                onDelete: "CASCADE"
            })
        );
    };

    public async down(queryRunner: QueryRunner): Promise<void> {
        // Drop the foreign key constraint before dropping the table
        const table = await queryRunner.getTable("users");
        const foreignKey = table!.foreignKeys.find(
            (fk) => fk.columnNames.indexOf("situationId") !== -1);
        if (foreignKey) {
            await queryRunner.dropForeignKey("users", foreignKey);
        };

        // Drop the users table
        await queryRunner.dropTable("users");
    };

};
