import { OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/models';
export declare class ManageProductsComponent implements OnInit {
    private productService;
    groupedProducts: {
        category: string;
        items: Product[];
    }[];
    loading: boolean;
    constructor(productService: ProductService);
    ngOnInit(): void;
    loadProducts(): void;
    groupProducts(products: Product[]): void;
    deleteProduct(id: string): void;
}
