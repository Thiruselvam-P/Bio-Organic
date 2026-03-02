"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartService = void 0;
const core_1 = require("@angular/core");
const rxjs_1 = require("rxjs");
let CartService = class CartService {
    cartItems = [];
    cartSubject = new rxjs_1.BehaviorSubject([]);
    cartCountSubject = new rxjs_1.BehaviorSubject(0);
    constructor() {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            this.cartItems = JSON.parse(savedCart);
            this.cartSubject.next(this.cartItems);
            this.updateCartCount();
        }
    }
    getCartCount() {
        return this.cartCountSubject.asObservable();
    }
    getItemCount() {
        return this.cartCountSubject.value;
    }
    updateCartCount() {
        const count = this.cartItems.reduce((total, item) => total + item.quantity, 0);
        this.cartCountSubject.next(count);
    }
    getCart() {
        return this.cartSubject.asObservable();
    }
    addToCart(product, quantity = 1) {
        const existingItem = this.cartItems.find(item => item._id === product._id);
        if (existingItem) {
            existingItem.quantity += quantity;
        }
        else {
            this.cartItems.push({ ...product, quantity });
        }
        this.saveCart();
    }
    removeFromCart(productId) {
        this.cartItems = this.cartItems.filter(item => item._id !== productId);
        this.saveCart();
    }
    updateQuantity(productId, quantity) {
        const item = this.cartItems.find(item => item._id === productId);
        if (item) {
            item.quantity = quantity;
            if (item.quantity <= 0) {
                this.removeFromCart(productId);
            }
            else {
                this.saveCart();
            }
        }
    }
    clearCart() {
        this.cartItems = [];
        this.saveCart();
    }
    getTotalAmount() {
        return this.cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    }
    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cartItems));
        this.cartSubject.next(this.cartItems);
        this.updateCartCount();
    }
};
exports.CartService = CartService;
exports.CartService = CartService = __decorate([
    (0, core_1.Injectable)({
        providedIn: 'root'
    }),
    __metadata("design:paramtypes", [])
], CartService);
//# sourceMappingURL=cart.service.js.map