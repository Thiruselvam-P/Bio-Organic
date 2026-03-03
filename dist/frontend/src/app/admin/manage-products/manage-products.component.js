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
exports.ManageProductsComponent = void 0;
const core_1 = require("@angular/core");
const product_service_1 = require("../../services/product.service");
let ManageProductsComponent = class ManageProductsComponent {
    productService;
    groupedProducts = [];
    loading = true;
    constructor(productService) {
        this.productService = productService;
    }
    ngOnInit() {
        this.loadProducts();
    }
    loadProducts() {
        this.loading = true;
        this.productService.getProducts().subscribe(data => {
            this.groupProducts(data);
            this.loading = false;
        });
    }
    groupProducts(products) {
        const groups = products.reduce((acc, product) => {
            const category = product.category || 'Uncategorized';
            if (!acc[category]) {
                acc[category] = [];
            }
            acc[category].push(product);
            return acc;
        }, {});
        this.groupedProducts = Object.keys(groups).map(category => ({
            category,
            items: groups[category]
        })).sort((a, b) => a.category.localeCompare(b.category));
    }
    deleteProduct(id) {
        if (confirm('Are you sure you want to delete this product?')) {
            this.productService.deleteProduct(id).subscribe(() => this.loadProducts());
        }
    }
};
exports.ManageProductsComponent = ManageProductsComponent;
exports.ManageProductsComponent = ManageProductsComponent = __decorate([
    (0, core_1.Component)({
        standalone: false,
        selector: 'app-manage-products',
        templateUrl: './manage-products.component.html',
        styleUrls: ['./manage-products.component.css']
    }),
    __metadata("design:paramtypes", [product_service_1.ProductService])
], ManageProductsComponent);
//# sourceMappingURL=manage-products.component.js.map