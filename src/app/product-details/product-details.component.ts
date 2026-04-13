import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [RouterLink,CommonModule,FormsModule],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit {
  productId: string = '';
  product: any;
  isLoading: boolean = true;
  stars: number[] = [];
  constructor(private route: ActivatedRoute, private http: HttpClient) {}

  ngOnInit(): void {
    this.stars = Array(5).fill(0); 
    this.productId = this.route.snapshot.paramMap.get('id') || '';
    this.fetchProductDetails();
  }

  fetchProductDetails(): void {
    this.isLoading = true;
    this.http.get<any>(`https://dummyjson.com/products/${this.productId}`)
      .subscribe(data => {
        this.product = data;
        this.isLoading = false;
      }, error => {
        console.error('Error fetching product details:', error);
        this.isLoading = false;
      });
  }
}
