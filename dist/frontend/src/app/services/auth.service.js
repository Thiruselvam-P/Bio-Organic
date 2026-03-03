"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const core_1 = require("@angular/core");
const http_1 = require("@angular/common/http");
const rxjs_1 = require("rxjs");
const router_1 = require("@angular/router");
let AuthService = class AuthService {
    http;
    router;
    apiUrl = 'http://localhost:3000/auth';
    currentUserSubject;
    currentUser;
    constructor(http, router) {
        this.http = http;
        this.router = router;
        const savedUser = localStorage.getItem('currentUser');
        this.currentUserSubject = new rxjs_1.BehaviorSubject(savedUser ? JSON.parse(savedUser) : null);
        this.currentUser = this.currentUserSubject.asObservable();
    }
    get currentUserValue() {
        return this.currentUserSubject.value;
    }
    register(userData) {
        return this.http.post(`${this.apiUrl}/register`, userData);
    }
    login(credentials) {
        return this.http.post(`${this.apiUrl}/login`, credentials).pipe((0, rxjs_1.tap)(response => {
            localStorage.setItem('token', response.access_token);
            localStorage.setItem('currentUser', JSON.stringify(response.user));
            this.currentUserSubject.next(response.user);
        }));
    }
    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('currentUser');
        this.currentUserSubject.next(null);
        this.router.navigate(['/login']);
    }
    isLoggedIn() {
        return !!this.currentUserValue;
    }
    isAdmin() {
        return this.currentUserValue?.role === 'ADMIN';
    }
    getUserName() {
        return this.currentUserValue?.name || null;
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, core_1.Injectable)({
        providedIn: 'root'
    }),
    __metadata("design:paramtypes", [http_1.HttpClient, router_1.Router])
], AuthService);
//# sourceMappingURL=auth.service.js.map