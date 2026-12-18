import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Product } from "./Products";

@Entity("productSituations")
export class ProductSituation {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({unique: true})
  nameSituation!: string;
  
  // Establishing a one-to-many relationship with the Product entity
  @OneToMany(() => Product, (products) => products.productSituation)
    products!: Product[];

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  createdAt!: Date;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP", onUpdate: "CURRENT_TIMESTAMP" })
  updatedAt!: Date;
}
