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
exports.CartComponent = void 0;
const core_1 = require("@angular/core");
const router_1 = require("@angular/router");
const cart_service_1 = require("../../services/cart.service");
let CartComponent = class CartComponent {
    cartService;
    router;
    cartItems = [];
    constructor(cartService, router) {
        this.cartService = cartService;
        this.router = router;
    }
    ngOnInit() {
        this.cartService.getCart().subscribe(items => {
            this.cartItems = items;
        });
    }
    updateQuantity(productId, qty) {
        if (productId) {
            const item = this.cartItems.find(i => i._id === productId);
            if (item) {
                let newQty = item.quantity + qty;
                if (newQty < 1)
                    return;
                this.cartService.updateQuantity(productId, newQty);
            }
        }
    }
    removeItem(productId) {
        if (productId) {
            this.cartService.removeFromCart(productId);
        }
    }
    getTotal() {
        return this.cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    }
    goToProducts() {
        this.router.navigate(['/products']);
    }
};
exports.CartComponent = CartComponent;
exports.CartComponent = CartComponent = __decorate([
    (0, core_1.Component)({
        standalone: false,
        selector: 'app-cart',
        templateUrl: './cart.component.html',
        styleUrls: ['./cart.component.css']
    }),
    __metadata("design:paramtypes", [cart_service_1.CartService, router_1.Router])
], CartComponent);
//# sourceMappingURL=cart.component.js.map