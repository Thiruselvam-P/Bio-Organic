import { OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
export declare class RegisterComponent implements OnInit {
    private formBuilder;
    private authService;
    private router;
    registerForm: FormGroup;
    loading: boolean;
    error: string;
    constructor(formBuilder: FormBuilder, authService: AuthService, router: Router);
    ngOnInit(): void;
    get f(): {
        [key: string]: import("@angular/forms", { with: { "resolution-mode": "import" } }).AbstractControl<any, any>;
    };
    onSubmit(): void;
}
