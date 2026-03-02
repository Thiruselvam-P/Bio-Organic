import { OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { OrderService } from '../../services/order.service';
import { Product } from '../../models/models';
export declare class CheckoutComponent implements OnInit {
    private route;
    private router;
    private productService;
    private orderService;
    product?: Product;
    quantity: number;
    loading: boolean;
    placing: boolean;
    shippingAddress: string;
    couponCode: string;
    deliveryDate: string;
    constructor(route: ActivatedRoute, router: Router, productService: ProductService, orderService: OrderService);
    ngOnInit(): void;
    placeOrder(): void;
}
