import { OnInit } from '@angular/core';
import { OrderService } from '../../services/order.service';
import { Order } from '../../models/models';
export declare class ManageOrdersComponent implements OnInit {
    private orderService;
    orders: Order[];
    loading: boolean;
    constructor(orderService: OrderService);
    ngOnInit(): void;
    loadOrders(): void;
    get pendingOrders(): number;
    get confirmedOrders(): number;
    updateStatus(id: string, status: string): void;
}
