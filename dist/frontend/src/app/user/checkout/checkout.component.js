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
exports.CheckoutComponent = void 0;
const core_1 = require("@angular/core");
const router_1 = require("@angular/router");
const product_service_1 = require("../../services/product.service");
const order_service_1 = require("../../services/order.service");
let CheckoutComponent = class CheckoutComponent {
    route;
    router;
    productService;
    orderService;
    product;
    quantity = 1;
    loading = true;
    placing = false;
    shippingAddress = '';
    couponCode = '';
    deliveryDate;
    constructor(route, router, productService, orderService) {
        this.route = route;
        this.router = router;
        this.productService = productService;
        this.orderService = orderService;
        const date = new Date();
        date.setDate(date.getDate() + 3);
        this.deliveryDate = date.toISOString().split('T')[0];
    }
    ngOnInit() {
        const productId = this.route.snapshot.paramMap.get('id');
        const qty = this.route.snapshot.queryParamMap.get('qty');
        if (qty)
            this.quantity = parseInt(qty);
        if (productId) {
            this.productService.getProduct(productId).subscribe({
                next: (data) => {
                    this.product = data;
                    this.loading = false;
                },
                error: () => this.router.navigate(['/products'])
            });
        }
    }
    placeOrder() {
        if (!this.product?._id || !this.shippingAddress)
            return;
        this.placing = true;
        this.orderService.placeOrder({
            productId: this.product._id,
            quantity: this.quantity,
            shippingAddress: this.shippingAddress,
            couponCode: this.couponCode,
            expectedDeliveryDate: new Date(this.deliveryDate)
        }).subscribe({
            next: () => {
                this.router.navigate(['/my-orders']);
            },
            error: () => {
                this.placing = false;
            }
        });
    }
};
exports.CheckoutComponent = CheckoutComponent;
exports.CheckoutComponent = CheckoutComponent = __decorate([
    (0, core_1.Component)({
        standalone: false,
        selector: 'app-checkout',
        templateUrl: './checkout.component.html',
        styleUrls: ['./checkout.component.css']
    }),
    __metadata("design:paramtypes", [router_1.ActivatedRoute,
        router_1.Router,
        product_service_1.ProductService,
        order_service_1.OrderService])
], CheckoutComponent);
//# sourceMappingURL=checkout.component.js.map