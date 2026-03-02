import { OnInit } from '@angular/core';
import { OrderService } from '../../services/order.service';
import { Order } from '../../models/models';
export declare class MyOrdersComponent implements OnInit {
    private orderService;
    orders: Order[];
    loading: boolean;
    constructor(orderService: OrderService);
    ngOnInit(): void;
}
