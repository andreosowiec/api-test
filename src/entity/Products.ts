import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { ProductCategory } from "./ProductCategory";
import { ProductSituation } from "./ProductSituations";

@Entity("products")
export class Product {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  description!: string; 

  @Column({ type: "decimal", precision: 10, scale: 2 })
  price!: number;

  // Establishing a many-to-one relationship with the ProductCategory entity
  @ManyToOne(() => ProductCategory, (productCategory) => productCategory.products)
  @JoinColumn({ name: "productCategoryId" }) // This decorator specifies the foreign key column name in the Product table
  productCategory!: ProductCategory;

  // Establishing a many-to-one relationship with the ProductSituation entity
  @ManyToOne(() => ProductSituation, (productSituation) => productSituation.products)
  @JoinColumn({ name: "productSituationId" }) // This decorator specifies the foreign key column name in the Product table
  productSituation!: ProductSituation;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  createdAt!: Date;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP", onUpdate: "CURRENT_TIMESTAMP" })
  updatedAt!: Date;
};
