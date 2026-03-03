import { OrdersService } from './orders.service';
import { CreateOrderDto, UpdateOrderStatusDto } from './dto/order.dto';
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    create(req: any, createOrderDto: CreateOrderDto): Promise<import("./schemas/order.schema").OrderDocument>;
    findMyOrders(req: any): Promise<import("./schemas/order.schema").OrderDocument[]>;
    findAll(): Promise<import("./schemas/order.schema").OrderDocument[]>;
    getSalesSummary(): Promise<{
        totalOrders: number;
        totalRevenue: number;
    }>;
    getSalesReport(date: string): Promise<{
        date: string;
        totalOrders: number;
        totalRevenue: number;
        totalProducts: number;
        orders: {
            id: any;
            product: any;
            quantity: number;
            amount: number;
            status: string;
        }[];
    }>;
    updateStatus(id: string, updateOrderStatusDto: UpdateOrderStatusDto): Promise<import("./schemas/order.schema").OrderDocument>;
}
