import { OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';
import { Product } from '../../models/models';
import { Router, ActivatedRoute } from '@angular/router';
export declare class ProductListComponent implements OnInit {
    private productService;
    private cartService;
    private orderService;
    private authService;
    private router;
    private route;
    products: Product[];
    loading: boolean;
    searchQuery: string;
    categoryFilter: string;
    constructor(productService: ProductService, cartService: CartService, orderService: OrderService, authService: AuthService, router: Router, route: ActivatedRoute);
    ngOnInit(): void;
    loadProducts(): void;
    onSearch(): void;
    addToCart(product: Product): void;
    buyNow(product: Product): void;
}
