import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cat-products',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './cat-products.component.html',
  styleUrls: ['./cat-products.component.css']
})
export class CatProductsComponent implements OnInit {

  categorySlug: string = '';
  products: any[] = [];
  isLoading: boolean = true;
  stars: number[] = [];

  constructor(private route: ActivatedRoute, private http: HttpClient) {}

  ngOnInit(): void {
    this.stars = Array(5).fill(0)
   
    this.route.paramMap.subscribe(params => {
      this.categorySlug = params.get('slug') || '';
      this.fetchProducts(); 
    });
  }

  fetchProducts(): void {
    this.isLoading = true; // Show loading spinner
    this.http.get<any>(`https://dummyjson.com/products/category/${this.categorySlug}`)
      .subscribe(data => {
        this.products = data.products; // Update the products array
        this.isLoading = false; // Hide the loading spinner
      }, error => {
        console.error('Error fetching products:', error);
        this.isLoading = false; // Hide the loading spinner even if there's an error
      });
  }
}
