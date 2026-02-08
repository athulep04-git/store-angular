import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Home } from './pages/home/home';
import { Pnf } from './pages/pnf/pnf';
import { AddProduct } from './pages/add-product/add-product';
import { EditProduct } from './pages/edit-product/edit-product';
import { AllProducts } from './pages/all-products/all-products';

export const routes: Routes = [
    { path: 'login', component: Login },
    { path: 'register', component: Register },
    { path: '', component: Home },
    { path: 'add-product', component: AddProduct },
    { path: 'edit-product/:id', component: EditProduct },
    { path: 'all-products', component: AllProducts },
    { path: '**', component: Pnf },

];
