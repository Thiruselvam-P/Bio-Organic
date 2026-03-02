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
exports.ProductListComponent = void 0;
const core_1 = require("@angular/core");
const product_service_1 = require("../../services/product.service");
const cart_service_1 = require("../../services/cart.service");
const order_service_1 = require("../../services/order.service");
const auth_service_1 = require("../../services/auth.service");
const router_1 = require("@angular/router");
let ProductListComponent = class ProductListComponent {
    productService;
    cartService;
    orderService;
    authService;
    router;
    route;
    products = [];
    loading = true;
    searchQuery = '';
    categoryFilter = '';
    constructor(productService, cartService, orderService, authService, router, route) {
        this.productService = productService;
        this.cartService = cartService;
        this.orderService = orderService;
        this.authService = authService;
        this.router = router;
        this.route = route;
    }
    ngOnInit() {
        this.route.queryParams.subscribe(params => {
            this.searchQuery = params['search'] || '';
            this.categoryFilter = params['category'] || '';
            this.loadProducts();
        });
    }
    loadProducts() {
        this.loading = true;
        this.productService.getProducts(this.searchQuery, this.categoryFilter).subscribe({
            next: (data) => {
                this.products = data;
                this.loading = false;
            },
            error: () => this.loading = false
        });
    }
    onSearch() {
        this.loadProducts();
    }
    addToCart(product) {
        this.cartService.addToCart(product);
    }
    buyNow(product) {
        if (!this.authService.isLoggedIn()) {
            this.router.navigate(['/login']);
            return;
        }
        this.router.navigate(['/checkout', product._id]);
    }
};
exports.ProductListComponent = ProductListComponent;
exports.ProductListComponent = ProductListComponent = __decorate([
    (0, core_1.Component)({
        standalone: false,
        selector: 'app-product-list',
        templateUrl: './product-list.component.html',
        styleUrls: ['./product-list.component.css']
    }),
    __metadata("design:paramtypes", [product_service_1.ProductService,
        cart_service_1.CartService,
        order_service_1.OrderService,
        auth_service_1.AuthService,
        router_1.Router,
        router_1.ActivatedRoute])
], ProductListComponent);
//# sourceMappingURL=product-list.component.js.map