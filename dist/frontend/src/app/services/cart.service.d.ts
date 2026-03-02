import { Product } from '../models/models';
export interface CartItem extends Product {
    quantity: number;
}
export declare class CartService {
    private cartItems;
    private cartSubject;
    private cartCountSubject;
    constructor();
    getCartCount(): import("rxjs").Observable<number>;
    getItemCount(): number;
    private updateCartCount;
    getCart(): import("rxjs").Observable<CartItem[]>;
    addToCart(product: Product, quantity?: number): void;
    removeFromCart(productId: string): void;
    updateQuantity(productId: string, quantity: number): void;
    clearCart(): void;
    getTotalAmount(): number;
    private saveCart;
}
