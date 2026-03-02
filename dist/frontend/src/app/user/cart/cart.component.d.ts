import { OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService, CartItem } from '../../services/cart.service';
export declare class CartComponent implements OnInit {
    private cartService;
    private router;
    cartItems: CartItem[];
    constructor(cartService: CartService, router: Router);
    ngOnInit(): void;
    updateQuantity(productId: string | undefined, qty: number): void;
    removeItem(productId: string | undefined): void;
    getTotal(): number;
    goToProducts(): void;
}
