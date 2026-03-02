import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';
import { Product } from '../../models/models';

@Component({
    standalone: false,
    selector: 'app-checkout',
    templateUrl: './checkout.component.html',
    styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
    product?: Product;
    quantity = 1;
    loading = true;
    placing = false;

    // User Info
    userName = 'Guest User';
    shippingAddress = 'Bonton Software Solutions Pvt Ltd, Sp Infocity, Block A, IIFL Towers, Kandanchavadi, Perungudi, CHENNAI, TAMIL NADU, 600096, India';

    // Checkout States
    checkoutStep = 1; // 1: Selection, 2: Final Review
    showAddressEditor = false;
    selectedPaymentMethod = 'cod';
    deliverySpeed = 'standard';
    couponCode = '';
    deliveryDate: string;
    tomorrowDate: string;

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private productService: ProductService,
        private orderService: OrderService,
        private authService: AuthService
    ) {
        // Set default delivery date to 3 days from now
        const date = new Date();
        date.setDate(date.getDate() + 3);
        this.deliveryDate = date.toISOString().split('T')[0];

        // Set tomorrow's date
        const tom = new Date();
        tom.setDate(tom.getDate() + 1);
        this.tomorrowDate = tom.toISOString().split('T')[0];
    }

    ngOnInit() {
        if (this.authService.isLoggedIn()) {
            this.userName = this.authService.getUserName() || 'Valuable Customer';
        }

        const productId = this.route.snapshot.paramMap.get('id');
        const qty = this.route.snapshot.queryParamMap.get('qty');
        if (qty) this.quantity = parseInt(qty);

        if (productId) {
            this.productService.getProduct(productId).subscribe({
                next: (data) => {
                    this.product = data;
                    this.loading = false;
                },
                error: () => this.router.navigate(['/products'])
            });
        }
    }

    nextStep() {
        if (this.checkoutStep < 2) this.checkoutStep++;
        window.scrollTo(0, 0);
    }

    goToStep(step: number) {
        this.checkoutStep = step;
        window.scrollTo(0, 0);
    }

    getPaymentMethodLabel() {
        switch (this.selectedPaymentMethod) {
            case 'cod': return 'Cash on Delivery / Pay on Delivery (Cash/Card)';
            case 'upi': return 'UPI (Scan and Pay)';
            case 'card': return 'Credit or Debit Card';
            default: return 'Not Selected';
        }
    }

    getShippingFee() {
        const subtotal = (this.product?.price || 0) * this.quantity;
        if (subtotal > 499) return 0;
        return this.deliverySpeed === 'fast' ? 79 : 40;
    }

    getTotal() {
        const subtotal = (this.product?.price || 0) * this.quantity;
        const shipping = this.getShippingFee();
        const codFee = this.selectedPaymentMethod === 'cod' ? 14 : 0;
        return subtotal + shipping + codFee;
    }

    setPaymentMethod(method: string) {
        this.selectedPaymentMethod = method;
    }

    placeOrder() {
        if (!this.product?._id || !this.shippingAddress) return;

        this.placing = true;
        this.orderService.placeOrder({
            productId: this.product._id,
            quantity: this.quantity,
            shippingAddress: this.shippingAddress,
            couponCode: this.couponCode,
            expectedDeliveryDate: new Date(this.deliveryDate)
        }).subscribe({
            next: () => {
                this.router.navigate(['/my-orders']);
            },
            error: () => {
                this.placing = false;
            }
        });
    }

    toggleAddressEditor() {
        this.showAddressEditor = !this.showAddressEditor;
    }
}
