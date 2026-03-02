export declare class CreateOrderDto {
    productId: string;
    quantity: number;
    shippingAddress: string;
    couponCode?: string;
    expectedDeliveryDate?: Date;
}
export declare class UpdateOrderStatusDto {
    orderStatus: string;
}
