import { OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/models';
export declare class ProductDetailsComponent implements OnInit {
    private route;
    private router;
    private productService;
    private orderService;
    private authService;
    private cartService;
    product?: Product;
    quantity: number;
    loading: boolean;
    placing: boolean;
    successMsg: string;
    constructor(route: ActivatedRoute, router: Router, productService: ProductService, orderService: OrderService, authService: AuthService, cartService: CartService);
    ngOnInit(): void;
    updateQty(change: number): void;
    placeOrder(): void;
    addToCart(): void;
}
