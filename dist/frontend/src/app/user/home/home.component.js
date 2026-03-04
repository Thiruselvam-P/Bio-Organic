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
const rxjs_1 = require("rxjs");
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
        (0, rxjs_1.forkJoin)({
            vegetables: this.productService.getProducts('', 'Vegetables'),
            fruits: this.productService.getProducts('', 'Fruits'),
            seeds: this.productService.getProducts('', 'Seeds'),
            millets: this.productService.getProducts('', 'Millets'),
            spices: this.productService.getProducts('', 'Spices'),
            rice: this.productService.getProducts('', 'Rice'),
            all: this.productService.getProducts()
        }).subscribe({
            next: (res) => {
                this.vegetables = res.vegetables.slice(0, 4);
                this.fruits = res.fruits.slice(0, 4);
                this.seeds = res.seeds.slice(0, 4);
                this.millets = res.millets.slice(0, 4);
                this.spices = res.spices.slice(0, 4);
                this.organicRice = res.rice.slice(0, 4);
                const totalProduce = this.vegetables.length + this.fruits.length + this.seeds.length +
                    this.millets.length + this.spices.length + this.organicRice.length;
                if (totalProduce === 0 && res.all.length > 0) {
                    this.vegetables = res.all.slice(0, 8);
                }
                this.marqueeProducts = res.all.length > 0 ? res.all.slice(0, 12) : [];
                this.loading = false;
            },
            error: (err) => {
                console.error('Error fetching featured products:', err);
                this.loading = false;
            }
        });
    }
    updateMarquee() {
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