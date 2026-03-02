import { OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';
import { Router } from '@angular/router';
export declare class NavbarComponent implements OnInit {
    authService: AuthService;
    private cartService;
    private router;
    cartCount: number;
    searchTerm: string;
    isScrolled: boolean;
    offers: string[];
    constructor(authService: AuthService, cartService: CartService, router: Router);
    ngOnInit(): void;
    logout(): void;
    search(): void;
    onWindowScroll(): void;
}
