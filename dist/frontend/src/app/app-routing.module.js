"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppRoutingModule = void 0;
const core_1 = require("@angular/core");
const router_1 = require("@angular/router");
const home_component_1 = require("./user/home/home.component");
const login_component_1 = require("./auth/login/login.component");
const register_component_1 = require("./auth/register/register.component");
const product_list_component_1 = require("./user/product-list/product-list.component");
const product_details_component_1 = require("./user/product-details/product-details.component");
const my_orders_component_1 = require("./user/my-orders/my-orders.component");
const dashboard_component_1 = require("./admin/dashboard/dashboard.component");
const manage_products_component_1 = require("./admin/manage-products/manage-products.component");
const add_product_component_1 = require("./admin/add-product/add-product.component");
const manage_orders_component_1 = require("./admin/manage-orders/manage-orders.component");
const services_component_1 = require("./user/services/services.component");
const contact_component_1 = require("./user/contact/contact.component");
const checkout_component_1 = require("./user/checkout/checkout.component");
const cart_component_1 = require("./user/cart/cart.component");
const about_component_1 = require("./user/about/about.component");
const auth_guard_1 = require("./guards/auth.guard");
const admin_guard_1 = require("./guards/admin.guard");
const routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', component: home_component_1.HomeComponent },
    { path: 'login', component: login_component_1.LoginComponent },
    { path: 'register', component: register_component_1.RegisterComponent },
    { path: 'products', component: product_list_component_1.ProductListComponent },
    { path: 'products/:id', component: product_details_component_1.ProductDetailsComponent },
    { path: 'services', component: services_component_1.ServicesComponent },
    { path: 'about', component: about_component_1.AboutComponent },
    { path: 'contact', component: contact_component_1.ContactComponent },
    { path: 'cart', component: cart_component_1.CartComponent },
    { path: 'my-orders', component: my_orders_component_1.MyOrdersComponent, canActivate: [auth_guard_1.AuthGuard] },
    { path: 'checkout/:id', component: checkout_component_1.CheckoutComponent, canActivate: [auth_guard_1.AuthGuard] },
    { path: 'dashboard', component: home_component_1.HomeComponent, canActivate: [auth_guard_1.AuthGuard] },
    { path: 'admin/dashboard', component: dashboard_component_1.AdminDashboardComponent, canActivate: [admin_guard_1.AdminGuard] },
    { path: 'admin/products', component: manage_products_component_1.ManageProductsComponent, canActivate: [admin_guard_1.AdminGuard] },
    { path: 'admin/add-product', component: add_product_component_1.AddProductComponent, canActivate: [admin_guard_1.AdminGuard] },
    { path: 'admin/edit-product/:id', component: add_product_component_1.AddProductComponent, canActivate: [admin_guard_1.AdminGuard] },
    { path: 'admin/orders', component: manage_orders_component_1.ManageOrdersComponent, canActivate: [admin_guard_1.AdminGuard] },
    { path: '**', redirectTo: '/home' }
];
let AppRoutingModule = class AppRoutingModule {
};
exports.AppRoutingModule = AppRoutingModule;
exports.AppRoutingModule = AppRoutingModule = __decorate([
    (0, core_1.NgModule)({
        imports: [router_1.RouterModule.forRoot(routes, {
                anchorScrolling: 'enabled',
                scrollPositionRestoration: 'enabled'
            })],
        exports: [router_1.RouterModule]
    })
], AppRoutingModule);
//# sourceMappingURL=app-routing.module.js.map