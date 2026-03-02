import { OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/models';
export declare class HomeComponent implements OnInit {
    private productService;
    private cartService;
    vegetables: Product[];
    seeds: Product[];
    fruits: Product[];
    millets: Product[];
    spices: Product[];
    organicRice: Product[];
    loading: boolean;
    constructor(productService: ProductService, cartService: CartService);
    ngOnInit(): void;
    marqueeProducts: Product[];
    fetchFeaturedProducts(): void;
    updateMarquee(): void;
    addToCart(product: Product): void;
}
