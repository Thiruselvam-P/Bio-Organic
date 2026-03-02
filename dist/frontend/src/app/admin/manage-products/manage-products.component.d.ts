import { OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/models';
export declare class ManageProductsComponent implements OnInit {
    private productService;
    products: Product[];
    constructor(productService: ProductService);
    ngOnInit(): void;
    loadProducts(): void;
    deleteProduct(id: string): void;
}
