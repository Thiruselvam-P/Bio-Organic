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
exports.HomeComponent = void 0;
const core_1 = require("@angular/core");
const product_service_1 = require("../../services/product.service");
const cart_service_1 = require("../../services/cart.service");
let HomeComponent = class HomeComponent {
    productService;
    cartService;
    vegetables = [];
    seeds = [];
    fruits = [];
    millets = [];
    spices = [];
    organicRice = [];
    loading = true;
    constructor(productService, cartService) {
        this.productService = productService;
        this.cartService = cartService;
    }
    ngOnInit() {
        this.fetchFeaturedProducts();
    }
    marqueeProducts = [];
    fetchFeaturedProducts() {
        this.loading = true;
        this.productService.getProducts('', 'Vegetables').subscribe({
            next: (data) => {
                this.vegetables = data.slice(0, 4);
                this.updateMarquee();
            },
            error: (err) => console.error('Error fetching vegetables:', err)
        });
        this.productService.getProducts('', 'Seeds').subscribe({
            next: (data) => {
                if (data && data.length > 0) {
                    this.seeds = data.slice(0, 4);
                }
                else {
                    this.productService.getProducts('', 'Organic').subscribe(orgData => {
                        this.seeds = orgData.slice(0, 4);
                        this.updateMarquee();
                    });
                }
                this.updateMarquee();
            },
            error: (err) => console.error('Error fetching seeds:', err)
        });
        this.productService.getProducts('', 'Fruits').subscribe({
            next: (data) => {
                this.fruits = data.slice(0, 4);
                this.updateMarquee();
            },
            error: (err) => console.error('Error fetching fruits:', err)
        });
        this.productService.getProducts('', 'Millets').subscribe({
            next: (data) => {
                this.millets = data.slice(0, 4);
                this.updateMarquee();
            },
            error: (err) => console.error('Error fetching millets:', err)
        });
        this.productService.getProducts('', 'Spices').subscribe({
            next: (data) => {
                this.spices = data.slice(0, 4);
                this.updateMarquee();
            },
            error: (err) => console.error('Error fetching spices:', err)
        });
        this.productService.getProducts('', 'Organic Rice').subscribe({
            next: (data) => {
                this.organicRice = data.slice(0, 4);
                this.loading = false;
                this.updateMarquee();
            },
            error: (err) => {
                console.error('Error fetching organic rice:', err);
                this.loading = false;
            }
        });
    }
    updateMarquee() {
        this.marqueeProducts = [
            ...this.vegetables,
            ...this.fruits,
            ...this.seeds,
            ...this.millets,
            ...this.spices,
            ...this.organicRice
        ];
    }
    addToCart(product) {
        this.cartService.addToCart(product);
    }
};
exports.HomeComponent = HomeComponent;
exports.HomeComponent = HomeComponent = __decorate([
    (0, core_1.Component)({
        standalone: false,
        selector: 'app-home',
        templateUrl: './home.component.html',
        styleUrl: './home.component.css'
    }),
    __metadata("design:paramtypes", [product_service_1.ProductService,
        cart_service_1.CartService])
], HomeComponent);
//# sourceMappingURL=home.component.js.map