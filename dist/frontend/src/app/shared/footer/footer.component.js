"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FooterComponent = void 0;
const core_1 = require("@angular/core");
let FooterComponent = class FooterComponent {
    currentYear = new Date().getFullYear();
    companyLinks = [
        { label: 'Our Mission', path: '/about' },
        { label: 'About Us', path: '/about' },
        { label: 'Bulk Enquiry', path: '/contact' }
    ];
    shopLinks = [
        { label: 'Dining Essentials', path: '/products' },
        { label: 'Beverage Solutions', path: '/products' },
        { label: 'Kitchen Tools', path: '/products' }
    ];
};
exports.FooterComponent = FooterComponent;
exports.FooterComponent = FooterComponent = __decorate([
    (0, core_1.Component)({
        standalone: false,
        selector: 'app-footer',
        templateUrl: './footer.component.html',
        styleUrl: './footer.component.css'
    })
], FooterComponent);
//# sourceMappingURL=footer.component.js.map