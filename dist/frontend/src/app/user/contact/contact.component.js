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
exports.ContactComponent = void 0;
const core_1 = require("@angular/core");
const forms_1 = require("@angular/forms");
const contact_service_1 = require("../../services/contact.service");
let ContactComponent = class ContactComponent {
    fb;
    contactService;
    contactForm;
    constructor(fb, contactService) {
        this.fb = fb;
        this.contactService = contactService;
        this.contactForm = this.fb.group({
            name: ['', forms_1.Validators.required],
            email: ['', [forms_1.Validators.required, forms_1.Validators.email]],
            mobile: ['', [forms_1.Validators.required, forms_1.Validators.pattern('^[0-9]{10}$')]],
            queryType: ['', forms_1.Validators.required],
            message: ['', forms_1.Validators.required],
        });
    }
    onSubmit() {
        if (!this.contactForm.valid)
            return;
        this.contactService.sendMessage(this.contactForm.value).subscribe({
            next: () => {
                alert('Message sent successfully!');
                this.contactForm.reset();
            },
            error: (err) => {
                console.error('Contact form submit error', err);
                alert('Failed to send message. Please try again later.');
            },
        });
    }
};
exports.ContactComponent = ContactComponent;
exports.ContactComponent = ContactComponent = __decorate([
    (0, core_1.Component)({
        selector: 'app-contact',
        templateUrl: './contact.component.html',
        styleUrls: ['./contact.component.css'],
        standalone: false,
    }),
    __metadata("design:paramtypes", [forms_1.FormBuilder,
        contact_service_1.ContactService])
], ContactComponent);
//# sourceMappingURL=contact.component.js.map