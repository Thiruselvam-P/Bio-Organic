import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { User } from '../models/models';
export declare class AuthService {
    private http;
    private router;
    private apiUrl;
    private currentUserSubject;
    currentUser: Observable<User | null>;
    constructor(http: HttpClient, router: Router);
    get currentUserValue(): User | null;
    register(userData: any): Observable<any>;
    login(credentials: any): Observable<any>;
    logout(): void;
    isLoggedIn(): boolean;
    isAdmin(): boolean;
    getUserName(): string | null;
}
