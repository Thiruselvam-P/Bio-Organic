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
exports.AddProductComponent = void 0;
const core_1 = require("@angular/core");
const forms_1 = require("@angular/forms");
const router_1 = require("@angular/router");
const product_service_1 = require("../../services/product.service");
let AddProductComponent = class AddProductComponent {
    fb;
    productService;
    router;
    route;
    productForm;
    loading = false;
    isEdit = false;
    productId;
    selectedFile = null;
    imagePreview = null;
    constructor(fb, productService, router, route) {
        this.fb = fb;
        this.productService = productService;
        this.router = router;
        this.route = route;
    }
    ngOnInit() {
        this.productForm = this.fb.group({
            productName: ['', forms_1.Validators.required],
            category: ['Vegetables', forms_1.Validators.required],
            description: ['', forms_1.Validators.required],
            price: [0, [forms_1.Validators.required, forms_1.Validators.min(0.01)]],
            availability: [true]
        });
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.isEdit = true;
            this.productId = id;
            this.productService.getProduct(id).subscribe(data => {
                this.productForm.patchValue(data);
                if (data.imageUrl) {
                    this.imagePreview = `http://localhost:3000/uploads/${data.imageUrl}`;
                }
            });
        }
    }
    onFileSelected(event) {
        const file = event.target.files[0];
        if (file) {
            this.selectedFile = file;
            const reader = new FileReader();
            reader.onload = () => {
                this.imagePreview = reader.result;
            };
            reader.readAsDataURL(file);
        }
    }
    onSubmit() {
        if (this.productForm.invalid)
            return;
        this.loading = true;
        const formData = new FormData();
        formData.append('productName', this.productForm.get('productName')?.value);
        formData.append('category', this.productForm.get('category')?.value);
        formData.append('description', this.productForm.get('description')?.value);
        formData.append('price', this.productForm.get('price')?.value);
        formData.append('availability', this.productForm.get('availability')?.value);
        if (this.selectedFile) {
            formData.append('image', this.selectedFile);
        }
        const request = this.isEdit
            ? this.productService.updateProduct(this.productId, formData)
            : this.productService.createProduct(formData);
        request.subscribe({
            next: () => this.router.navigate(['/admin/products']),
            error: () => this.loading = false
        });
    }
};
exports.AddProductComponent = AddProductComponent;
exports.AddProductComponent = AddProductComponent = __decorate([
    (0, core_1.Component)({
        standalone: false,
        selector: 'app-add-product',
        templateUrl: './add-product.component.html',
        styleUrls: ['./add-product.component.css']
    }),
    __metadata("design:paramtypes", [forms_1.FormBuilder,
        product_service_1.ProductService,
        router_1.Router,
        router_1.ActivatedRoute])
], AddProductComponent);
//# sourceMappingURL=add-product.component.js.map