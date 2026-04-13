import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule,RouterLink,FormsModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit{
  categories: { slug: string; name: string; url: string }[] = [];
  searchTerm: string = '';
  
  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.http.get<{ slug: string; name: string; url: string }[]>('https://dummyjson.com/products/categories')
      .subscribe(data => {
        this.categories = data;
      });
  }

  filteredCategories() {
    return this.categories.filter(category =>
      category.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }
  viewCategoryProducts(categorySlug: string): void {
    this.router.navigate(['/cat-products', categorySlug]);
  }
  

}
