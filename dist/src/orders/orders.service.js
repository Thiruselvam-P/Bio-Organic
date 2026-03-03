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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const order_schema_1 = require("./schemas/order.schema");
const products_service_1 = require("../products/products.service");
let OrdersService = class OrdersService {
    orderModel;
    productsService;
    constructor(orderModel, productsService) {
        this.orderModel = orderModel;
        this.productsService = productsService;
    }
    async create(userId, createOrderDto) {
        const product = await this.productsService.findOne(createOrderDto.productId);
        const totalAmount = product.price * createOrderDto.quantity;
        const createdOrder = new this.orderModel({
            userId,
            ...createOrderDto,
            totalAmount,
        });
        return createdOrder.save();
    }
    async findAll() {
        return this.orderModel.find().populate('userId', 'name email').populate('productId').exec();
    }
    async findMyOrders(userId) {
        return this.orderModel.find({ userId }).populate('productId').exec();
    }
    async updateStatus(id, updateOrderStatusDto) {
        const updatedOrder = await this.orderModel
            .findByIdAndUpdate(id, { orderStatus: updateOrderStatusDto.orderStatus }, { new: true })
            .exec();
        if (!updatedOrder) {
            throw new common_1.NotFoundException(`Order with ID ${id} not found`);
        }
        return updatedOrder;
    }
    async getSalesSummary() {
        const orders = await this.orderModel.find().exec();
        const totalOrders = orders.length;
        const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
        return {
            totalOrders,
            totalRevenue,
        };
    }
    async getSalesByDate(dateStr) {
        let year, month, day;
        const [p1, p2, p3] = dateStr.split('-').map(Number);
        if (p1 > 1000) {
            [year, month, day] = [p1, p2, p3];
        }
        else {
            [day, month, year] = [p1, p2, p3];
        }
        const start = new Date(year, month - 1, day, 0, 0, 0, 0);
        const end = new Date(year, month - 1, day, 23, 59, 59, 999);
        const orders = await this.orderModel.find({
            createdAt: { $gte: start, $lte: end }
        }).populate('productId').exec();
        const totalOrders = orders.length;
        const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
        const totalProducts = orders.reduce((sum, order) => sum + (order.quantity || 0), 0);
        return {
            date: dateStr,
            totalOrders,
            totalRevenue,
            totalProducts,
            orders: orders.map(o => ({
                id: o._id,
                product: o.productId?.productName || 'Deleted Product',
                quantity: o.quantity,
                amount: o.totalAmount,
                status: o.orderStatus
            }))
        };
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(order_schema_1.Order.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        products_service_1.ProductsService])
], OrdersService);
//# sourceMappingURL=orders.service.js.map