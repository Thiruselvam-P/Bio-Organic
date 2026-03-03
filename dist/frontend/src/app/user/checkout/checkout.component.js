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
const auth_service_1 = require("../../services/auth.service");
let CheckoutComponent = class CheckoutComponent {
    route;
    router;
    productService;
    orderService;
    authService;
    product;
    quantity = 1;
    loading = true;
    placing = false;
    userName = 'Guest User';
    shippingAddress = 'Bonton Software Solutions Pvt Ltd, Sp Infocity, Block A, IIFL Towers, Kandanchavadi, Perungudi, CHENNAI, TAMIL NADU, 600096, India';
    checkoutStep = 1;
    showAddressEditor = false;
    selectedPaymentMethod = 'cod';
    deliverySpeed = 'standard';
    couponCode = '';
    deliveryDate;
    tomorrowDate;
    constructor(route, router, productService, orderService, authService) {
        this.route = route;
        this.router = router;
        this.productService = productService;
        this.orderService = orderService;
        this.authService = authService;
        const date = new Date();
        date.setDate(date.getDate() + 3);
        this.deliveryDate = date.toISOString().split('T')[0];
        const tom = new Date();
        tom.setDate(tom.getDate() + 1);
        this.tomorrowDate = tom.toISOString().split('T')[0];
    }
    ngOnInit() {
        if (this.authService.isLoggedIn()) {
            this.userName = this.authService.getUserName() || 'Valuable Customer';
        }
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
    nextStep() {
        if (this.checkoutStep < 2)
            this.checkoutStep++;
        window.scrollTo(0, 0);
    }
    goToStep(step) {
        this.checkoutStep = step;
        window.scrollTo(0, 0);
    }
    getPaymentMethodLabel() {
        switch (this.selectedPaymentMethod) {
            case 'cod': return 'Cash on Delivery / Pay on Delivery (Cash/Card)';
            case 'upi': return 'UPI (Scan and Pay)';
            case 'card': return 'Credit or Debit Card';
            default: return 'Not Selected';
        }
    }
    getShippingFee() {
        const subtotal = (this.product?.price || 0) * this.quantity;
        if (subtotal > 499)
            return 0;
        return this.deliverySpeed === 'fast' ? 79 : 40;
    }
    getTotal() {
        const subtotal = (this.product?.price || 0) * this.quantity;
        const shipping = this.getShippingFee();
        const codFee = this.selectedPaymentMethod === 'cod' ? 14 : 0;
        return subtotal + shipping + codFee;
    }
    setPaymentMethod(method) {
        this.selectedPaymentMethod = method;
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
    toggleAddressEditor() {
        this.showAddressEditor = !this.showAddressEditor;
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
        order_service_1.OrderService,
        auth_service_1.AuthService])
], CheckoutComponent);
//# sourceMappingURL=checkout.component.js.map