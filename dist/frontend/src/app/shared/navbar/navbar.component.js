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
exports.NavbarComponent = void 0;
const core_1 = require("@angular/core");
const auth_service_1 = require("../../services/auth.service");
const cart_service_1 = require("../../services/cart.service");
const router_1 = require("@angular/router");
let NavbarComponent = class NavbarComponent {
    authService;
    cartService;
    router;
    cartCount = 0;
    searchTerm = '';
    isScrolled = false;
    searchOpen = false;
    searchInputRef;
    offers = [
        'Order Above ₹799 - Get 3 Free Gifts + 10% Extra 🎁',
        'Order Above ₹999 - Get Apron + 10% Extra 🛒',
        'Order Above ₹1999 - Get Makeup Pouch + 10% Extra 👝',
        'Order Above ₹4999 - Get Tumbler + 10% Extra 🥤',
        "Women's Day Sale is LIVE 🌸"
    ];
    constructor(authService, cartService, router) {
        this.authService = authService;
        this.cartService = cartService;
        this.router = router;
    }
    ngOnInit() {
        this.cartService.getCartCount().subscribe({
            next: (count) => {
                this.cartCount = count;
            },
            error: (err) => {
                console.error('Cart count error:', err);
            },
        });
    }
    toggleSearch() {
        if (this.searchOpen && this.searchTerm.trim()) {
            this.search();
        }
        else {
            this.searchOpen = !this.searchOpen;
            if (this.searchOpen) {
                setTimeout(() => {
                    this.searchInputRef?.nativeElement.focus();
                }, 200);
            }
            else {
                this.searchTerm = '';
            }
        }
    }
    search() {
        const term = this.searchTerm.trim();
        if (term) {
            this.router.navigate(['/products'], { queryParams: { search: term } });
            this.searchTerm = '';
            this.searchOpen = false;
        }
    }
    onDocumentClick(event) {
        const target = event.target;
        if (this.searchOpen && !target.closest('.search-wrap')) {
            this.searchOpen = false;
            this.searchTerm = '';
        }
    }
    logout() {
        this.authService.logout();
    }
    onWindowScroll() {
        this.isScrolled = window.scrollY > 20;
    }
};
exports.NavbarComponent = NavbarComponent;
__decorate([
    (0, core_1.ViewChild)('searchInput'),
    __metadata("design:type", core_1.ElementRef)
], NavbarComponent.prototype, "searchInputRef", void 0);
__decorate([
    (0, core_1.HostListener)('document:click', ['$event']),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [MouseEvent]),
    __metadata("design:returntype", void 0)
], NavbarComponent.prototype, "onDocumentClick", null);
__decorate([
    (0, core_1.HostListener)('window:scroll', []),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], NavbarComponent.prototype, "onWindowScroll", null);
exports.NavbarComponent = NavbarComponent = __decorate([
    (0, core_1.Component)({
        standalone: false,
        selector: 'app-navbar',
        templateUrl: './navbar.component.html',
        styleUrls: ['./navbar.component.css'],
    }),
    __metadata("design:paramtypes", [auth_service_1.AuthService,
        cart_service_1.CartService,
        router_1.Router])
], NavbarComponent);
//# sourceMappingURL=navbar.component.js.map