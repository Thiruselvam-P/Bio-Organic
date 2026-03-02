import { ProductsService } from './products.service';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    findAll(search?: string, category?: string): Promise<import("./schemas/product.schema").ProductDocument[]>;
    findOne(id: string): Promise<import("./schemas/product.schema").ProductDocument>;
    create(createProductDto: any, file: Express.Multer.File): Promise<import("./schemas/product.schema").ProductDocument>;
    update(id: string, updateProductDto: any, file: Express.Multer.File): Promise<import("./schemas/product.schema").ProductDocument>;
    remove(id: string): Promise<void>;
}
