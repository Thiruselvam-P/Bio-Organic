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
exports.RegisterComponent = void 0;
const core_1 = require("@angular/core");
const forms_1 = require("@angular/forms");
const router_1 = require("@angular/router");
const auth_service_1 = require("../../services/auth.service");
let RegisterComponent = class RegisterComponent {
    formBuilder;
    authService;
    router;
    registerForm;
    loading = false;
    error = '';
    constructor(formBuilder, authService, router) {
        this.formBuilder = formBuilder;
        this.authService = authService;
        this.router = router;
        if (this.authService.isLoggedIn()) {
            this.router.navigate(['/home']);
        }
    }
    ngOnInit() {
        this.registerForm = this.formBuilder.group({
            name: ['', forms_1.Validators.required],
            email: ['', [forms_1.Validators.required, forms_1.Validators.email]],
            phone: ['', forms_1.Validators.required],
            password: ['', [forms_1.Validators.required, forms_1.Validators.minLength(6)]],
            role: ['USER', forms_1.Validators.required]
        });
    }
    get f() { return this.registerForm.controls; }
    onSubmit() {
        if (this.registerForm.invalid)
            return;
        this.loading = true;
        this.error = '';
        this.authService.register(this.registerForm.value).subscribe({
            next: () => {
                this.router.navigate(['/login'], { queryParams: { registered: true } });
            },
            error: err => {
                this.error = err.error.message || 'Registration failed';
                this.loading = false;
            }
        });
    }
};
exports.RegisterComponent = RegisterComponent;
exports.RegisterComponent = RegisterComponent = __decorate([
    (0, core_1.Component)({
        standalone: false,
        selector: 'app-register',
        templateUrl: './register.component.html',
        styleUrls: ['./register.component.css']
    }),
    __metadata("design:paramtypes", [forms_1.FormBuilder,
        auth_service_1.AuthService,
        router_1.Router])
], RegisterComponent);
//# sourceMappingURL=register.component.js.map