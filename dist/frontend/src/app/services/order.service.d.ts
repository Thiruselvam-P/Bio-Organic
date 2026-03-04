import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order } from '../models/models';
export declare class OrderService {
    private http;
    private apiUrl;
    constructor(http: HttpClient);
    placeOrder(orderData: any): Observable<Order>;
    getMyOrders(): Observable<Order[]>;
    getAllOrders(): Observable<Order[]>;
    updateOrderStatus(id: string, status: string): Observable<Order>;
    getSalesSummary(): Observable<any>;
    getSalesReportByDate(date: string): Observable<any>;
}
