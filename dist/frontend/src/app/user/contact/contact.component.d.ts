import { FormBuilder, FormGroup } from '@angular/forms';
import { ContactService } from '../../services/contact.service';
export declare class ContactComponent {
    private fb;
    private contactService;
    contactForm: FormGroup;
    constructor(fb: FormBuilder, contactService: ContactService);
    onSubmit(): void;
}
