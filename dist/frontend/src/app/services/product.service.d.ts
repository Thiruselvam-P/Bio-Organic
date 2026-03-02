import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/models';
export declare class ProductService {
    private http;
    private apiUrl;
    constructor(http: HttpClient);
    getProducts(search?: string, category?: string): Observable<Product[]>;
    getProduct(id: string): Observable<Product>;
    createProduct(product: any): Observable<Product>;
    updateProduct(id: string, product: any): Observable<Product>;
    deleteProduct(id: string): Observable<any>;
}
