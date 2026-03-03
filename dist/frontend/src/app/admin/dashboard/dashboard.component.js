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
exports.AdminDashboardComponent = void 0;
const core_1 = require("@angular/core");
const order_service_1 = require("../../services/order.service");
const product_service_1 = require("../../services/product.service");
let AdminDashboardComponent = class AdminDashboardComponent {
    orderService;
    productService;
    summary;
    productCount = 0;
    today = new Date();
    selectedDate = new Date().toISOString().split('T')[0];
    salesReport = null;
    isLoadingReport = false;
    constructor(orderService, productService) {
        this.orderService = orderService;
        this.productService = productService;
    }
    ngOnInit() {
        this.orderService.getSalesSummary().subscribe(data => this.summary = data);
        this.productService.getProducts().subscribe(data => this.productCount = data.length);
        this.fetchSalesReport();
    }
    onDateChange(event) {
        this.selectedDate = event.target.value;
        this.fetchSalesReport();
    }
    fetchSalesReport() {
        if (!this.selectedDate)
            return;
        this.isLoadingReport = true;
        this.orderService.getSalesReportByDate(this.selectedDate).subscribe({
            next: (data) => {
                this.salesReport = data;
                this.isLoadingReport = false;
            },
            error: (err) => {
                console.error('Error fetching sales report:', err);
                this.isLoadingReport = false;
            }
        });
    }
};
exports.AdminDashboardComponent = AdminDashboardComponent;
exports.AdminDashboardComponent = AdminDashboardComponent = __decorate([
    (0, core_1.Component)({
        standalone: false,
        selector: 'app-admin-dashboard',
        templateUrl: './dashboard.component.html',
        styleUrls: ['./dashboard.component.css']
    }),
    __metadata("design:paramtypes", [order_service_1.OrderService,
        product_service_1.ProductService])
], AdminDashboardComponent);
//# sourceMappingURL=dashboard.component.js.map