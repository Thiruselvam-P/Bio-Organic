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
exports.MyOrdersComponent = void 0;
const core_1 = require("@angular/core");
const order_service_1 = require("../../services/order.service");
let MyOrdersComponent = class MyOrdersComponent {
    orderService;
    orders = [];
    loading = true;
    constructor(orderService) {
        this.orderService = orderService;
    }
    ngOnInit() {
        this.orderService.getMyOrders().subscribe({
            next: (data) => {
                this.orders = data;
                this.loading = false;
            },
            error: () => this.loading = false
        });
    }
};
exports.MyOrdersComponent = MyOrdersComponent;
exports.MyOrdersComponent = MyOrdersComponent = __decorate([
    (0, core_1.Component)({
        standalone: false,
        selector: 'app-my-orders',
        templateUrl: './my-orders.component.html',
        styleUrls: ['./my-orders.component.css']
    }),
    __metadata("design:paramtypes", [order_service_1.OrderService])
], MyOrdersComponent);
//# sourceMappingURL=my-orders.component.js.map