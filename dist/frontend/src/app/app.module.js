"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const core_1 = require("@angular/core");
const platform_browser_1 = require("@angular/platform-browser");
const http_1 = require("@angular/common/http");
const forms_1 = require("@angular/forms");
const app_routing_module_1 = require("./app-routing.module");
const app_component_1 = require("./app.component");
const navbar_component_1 = require("./shared/navbar/navbar.component");
const footer_component_1 = require("./shared/footer/footer.component");
const login_component_1 = require("./auth/login/login.component");
const register_component_1 = require("./auth/register/register.component");
const home_component_1 = require("./user/home/home.component");
const product_list_component_1 = require("./user/product-list/product-list.component");
const product_details_component_1 = require("./user/product-details/product-details.component");
const my_orders_component_1 = require("./user/my-orders/my-orders.component");
const services_component_1 = require("./user/services/services.component");
const contact_component_1 = require("./user/contact/contact.component");
const dashboard_component_1 = require("./admin/dashboard/dashboard.component");
const manage_products_component_1 = require("./admin/manage-products/manage-products.component");
const add_product_component_1 = require("./admin/add-product/add-product.component");
const manage_orders_component_1 = require("./admin/manage-orders/manage-orders.component");
const checkout_component_1 = require("./user/checkout/checkout.component");
const cart_component_1 = require("./user/cart/cart.component");
const jwt_interceptor_1 = require("./interceptors/jwt.interceptor");
const about_component_1 = require("./user/about/about.component");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, core_1.NgModule)({
        declarations: [
            app_component_1.AppComponent,
            navbar_component_1.NavbarComponent,
            footer_component_1.FooterComponent,
            login_component_1.LoginComponent,
            register_component_1.RegisterComponent,
            home_component_1.HomeComponent,
            product_list_component_1.ProductListComponent,
            product_details_component_1.ProductDetailsComponent,
            my_orders_component_1.MyOrdersComponent,
            services_component_1.ServicesComponent,
            dashboard_component_1.AdminDashboardComponent,
            manage_products_component_1.ManageProductsComponent,
            add_product_component_1.AddProductComponent,
            manage_orders_component_1.ManageOrdersComponent,
            checkout_component_1.CheckoutComponent,
            cart_component_1.CartComponent,
            contact_component_1.ContactComponent,
            about_component_1.AboutComponent
        ],
        imports: [
            platform_browser_1.BrowserModule,
            app_routing_module_1.AppRoutingModule,
            http_1.HttpClientModule,
            forms_1.FormsModule,
            forms_1.ReactiveFormsModule,
        ],
        providers: [
            { provide: http_1.HTTP_INTERCEPTORS, useClass: jwt_interceptor_1.JwtInterceptor, multi: true },
        ],
        bootstrap: [app_component_1.AppComponent],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map