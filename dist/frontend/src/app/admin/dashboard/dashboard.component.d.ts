import { OnInit } from '@angular/core';
import { OrderService } from '../../services/order.service';
import { ProductService } from '../../services/product.service';
export declare class AdminDashboardComponent implements OnInit {
    private orderService;
    private productService;
    summary: any;
    productCount: number;
    constructor(orderService: OrderService, productService: ProductService);
    ngOnInit(): void;
}
