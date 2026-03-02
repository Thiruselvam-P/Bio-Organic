import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
export declare class ContactService {
    private http;
    private apiUrl;
    constructor(http: HttpClient);
    sendMessage(data: any): Observable<any>;
}
