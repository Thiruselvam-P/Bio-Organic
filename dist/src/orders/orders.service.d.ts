import { Model } from 'mongoose';
import { OrderDocument } from './schemas/order.schema';
import { CreateOrderDto, UpdateOrderStatusDto } from './dto/order.dto';
import { ProductsService } from '../products/products.service';
export declare class OrdersService {
    private orderModel;
    private productsService;
    constructor(orderModel: Model<OrderDocument>, productsService: ProductsService);
    create(userId: string, createOrderDto: CreateOrderDto): Promise<OrderDocument>;
    findAll(): Promise<OrderDocument[]>;
    findMyOrders(userId: string): Promise<OrderDocument[]>;
    updateStatus(id: string, updateOrderStatusDto: UpdateOrderStatusDto): Promise<OrderDocument>;
    getSalesSummary(): Promise<{
        totalOrders: number;
        totalRevenue: number;
    }>;
    getSalesByDate(dateStr: string): Promise<{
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
}
