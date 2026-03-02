import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/models';

@Component({
  standalone: false,
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  vegetables: Product[] = [];
  seeds: Product[] = [];
  fruits: Product[] = [];
  millets: Product[] = [];
  spices: Product[] = [];
  organicRice: Product[] = [];
  loading = true;

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) { }

  ngOnInit(): void {
    this.fetchFeaturedProducts();
  }

  marqueeProducts: Product[] = [];

  fetchFeaturedProducts() {
    this.loading = true;

    // Fetch Vegetables
    this.productService.getProducts('', 'Vegetables').subscribe({
      next: (data) => {
        this.vegetables = data.slice(0, 4);
        this.updateMarquee();
      },
      error: (err) => console.error('Error fetching vegetables:', err)
    });

    // Fetch Seeds
    this.productService.getProducts('', 'Seeds').subscribe({
      next: (data) => {
        if (data && data.length > 0) {
          this.seeds = data.slice(0, 4);
        } else {
          this.productService.getProducts('', 'Organic').subscribe(orgData => {
            this.seeds = orgData.slice(0, 4);
            this.updateMarquee();
          });
        }
        this.updateMarquee();
      },
      error: (err) => console.error('Error fetching seeds:', err)
    });

    // Fetch Fruits
    this.productService.getProducts('', 'Fruits').subscribe({
      next: (data) => {
        this.fruits = data.slice(0, 4);
        this.updateMarquee();
      },
      error: (err) => console.error('Error fetching fruits:', err)
    });

    // Fetch Millets
    this.productService.getProducts('', 'Millets').subscribe({
      next: (data) => {
        this.millets = data.slice(0, 4);
        this.updateMarquee();
      },
      error: (err) => console.error('Error fetching millets:', err)
    });

    // Fetch Spices
    this.productService.getProducts('', 'Spices').subscribe({
      next: (data) => {
        this.spices = data.slice(0, 4);
        this.updateMarquee();
      },
      error: (err) => console.error('Error fetching spices:', err)
    });

    // Fetch Organic Rice
    this.productService.getProducts('', 'Organic Rice').subscribe({
      next: (data) => {
        this.organicRice = data.slice(0, 4);
        this.loading = false;
        this.updateMarquee();
      },
      error: (err) => {
        console.error('Error fetching organic rice:', err);
        this.loading = false;
      }
    });
  }

  updateMarquee() {
    // Combine all products and shuffle or take a subset
    this.marqueeProducts = [
      ...this.vegetables,
      ...this.fruits,
      ...this.seeds,
      ...this.millets,
      ...this.spices,
      ...this.organicRice
    ];
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}
