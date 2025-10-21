import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Login } from './features/login/login';
import { SignUp } from './features/sign-up/sign-up';
import { Products } from './features/products/products';
import { ProductDetails } from './features/product-details/product-details';
import { Categories } from './features/categories/categories';
import { Brands } from './features/brands/brands';
import { Notfound } from './features/notfound/notfound';
import { Cart } from './features/cart/cart';
import { authGuard } from './core/guard/auth-guard';
import { loggedInGuard } from './core/guard/logged-in-guard';
import { ForgetPasswordComponent } from './features/forget-password-component/forget-password-component';
import { Checkout } from './features/checkout/checkout';

export const routes: Routes = [
    {path:"",redirectTo:'home',pathMatch:'full'} ,
    {path:'home',component:Home},
    {path:'login',component:Login,canActivate:[loggedInGuard]},
    {path:'signup',component:SignUp,canActivate:[loggedInGuard]},
    {path:'resetPassword',component:ForgetPasswordComponent,canActivate:[loggedInGuard]},
    {path:'products',component:Products},
    {path:'productDetails/:id',component:ProductDetails},
    {path:'categories',component:Categories},
    {path:'brands',component:Brands},
    {path:'cart',component:Cart,canActivate:[authGuard]},
    {path:'checkOut/:id',component:Checkout,canActivate:[authGuard]},
    {path:'**',component:Notfound},
];
