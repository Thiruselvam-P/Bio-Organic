import { OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
export declare class AddProductComponent implements OnInit {
    private fb;
    private productService;
    private router;
    private route;
    productForm: FormGroup;
    loading: boolean;
    isEdit: boolean;
    productId?: string;
    selectedFile: File | null;
    imagePreview: string | ArrayBuffer | null;
    constructor(fb: FormBuilder, productService: ProductService, router: Router, route: ActivatedRoute);
    ngOnInit(): void;
    onFileSelected(event: any): void;
    onSubmit(): void;
}
