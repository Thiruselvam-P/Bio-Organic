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
exports.ProductDetailsComponent = void 0;
const core_1 = require("@angular/core");
const router_1 = require("@angular/router");
const product_service_1 = require("../../services/product.service");
const order_service_1 = require("../../services/order.service");
const auth_service_1 = require("../../services/auth.service");
const cart_service_1 = require("../../services/cart.service");
let ProductDetailsComponent = class ProductDetailsComponent {
    route;
    router;
    productService;
    orderService;
    authService;
    cartService;
    product;
    quantity = 1;
    loading = true;
    placing = false;
    successMsg = '';
    constructor(route, router, productService, orderService, authService, cartService) {
        this.route = route;
        this.router = router;
        this.productService = productService;
        this.orderService = orderService;
        this.authService = authService;
        this.cartService = cartService;
    }
    ngOnInit() {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.productService.getProduct(id).subscribe({
                next: (data) => {
                    this.product = data;
                    this.loading = false;
                },
                error: () => this.router.navigate(['/products'])
            });
        }
    }
    updateQty(change) {
        const newQty = this.quantity + change;
        if (newQty >= 1)
            this.quantity = newQty;
    }
    placeOrder() {
        if (!this.authService.isLoggedIn()) {
            this.router.navigate(['/login']);
            return;
        }
        if (!this.product?._id)
            return;
        this.router.navigate(['/checkout', this.product._id], {
            queryParams: { qty: this.quantity }
        });
    }
    addToCart() {
        if (!this.product)
            return;
        this.cartService.addToCart(this.product, this.quantity);
        this.successMsg = 'Product added to cart!';
    }
};
exports.ProductDetailsComponent = ProductDetailsComponent;
exports.ProductDetailsComponent = ProductDetailsComponent = __decorate([
    (0, core_1.Component)({
        standalone: false,
        selector: 'app-product-details',
        templateUrl: './product-details.component.html',
        styleUrls: ['./product-details.component.css']
    }),
    __metadata("design:paramtypes", [router_1.ActivatedRoute,
        router_1.Router,
        product_service_1.ProductService,
        order_service_1.OrderService,
        auth_service_1.AuthService,
        cart_service_1.CartService])
], ProductDetailsComponent);
//# sourceMappingURL=product-details.component.js.map