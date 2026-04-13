import { Routes } from '@angular/router';
import { ProductsComponent } from './products/products.component';
import { CatComponent } from './cat/cat.component';
import { HomeComponent } from './home/home.component';
import { CatProductsComponent } from './cat-products/cat-products.component';
import { ProductDetailsComponent } from './product-details/product-details.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'products', component: ProductsComponent },
    { path: 'cat', component: CatComponent },
    { path: 'cat-products/:slug', component: CatProductsComponent },
    {
        path: 'products/:id',
        component: ProductDetailsComponent
     },

     {
        path: 'login',
        component: LoginComponent
     },
     {
        path: 'register',
        component: RegisterComponent
     }

];
