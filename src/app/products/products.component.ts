import { Component, NgModule, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent  implements OnInit {
  products: any[] = [];
  loading: boolean = false;
  error: string | null = null;
  selectedProduct: any;
  stars: number[] = [];
  isLoading: boolean = true;
  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.stars = Array(5).fill(0); 

    this.isLoading = true;

    this.http.get<any>('https://dummyjson.com/products')
      .subscribe(
        (data: any) => {
          this.products = data.products;
          this.isLoading = false; 
        },
        (error) => {
          console.error('Error loading products:', error);
          this.isLoading = false; 
        }
      );
  }

}
