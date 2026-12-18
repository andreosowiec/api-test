import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Product } from "./Products";

@Entity("productCategory")
export class ProductCategory {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({unique: true})
  nameProductCategory!: string;

  // Establishing a one-to-many relationship with the Product entity
  @OneToMany(() => Product, (products) => products.productCategory)
    products!: Product[];

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  createdAt!: Date;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP", onUpdate: "CURRENT_TIMESTAMP" })
  updatedAt!: Date;
}
