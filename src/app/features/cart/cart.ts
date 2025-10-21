import { Component, inject } from '@angular/core';
import { CartService } from '../../core/service/cart/cart-service';
import { Icartproduct } from '../../core/interface/cart/icartproduct';
import { CurrencyPipe } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class Cart {
  cartId!:string;
  productList:Icartproduct[]=[];
  totalPrice:number =0;


  private cart = inject(CartService);
  private toastr = inject(ToastrService)


  getCart(){
    this.cart.getCartProducts().subscribe({
      next:(res)=>{
        this.cartId = res.data._id;
        this.totalPrice = res.data.totalCartPrice;
        this.productList = res.data.products;
        this.cart.cartNumber.next(res.numOfCartItems)
      }
    })
  }

  removeItem(id:string){
    this.cart.deleteProductToCart(id).subscribe({
      next:(res)=>{
        this.toastr.success('product deleted..');
        this.getCart()
      },error(err){
        console.log(err)
      },
    })
  }

  updateProduct(count:number,id:string){
    this.cart.updateProductToCart(count,id).subscribe({
      next:(res)=>{
        this.toastr.success('product updated successfully..');
        this.getCart()
      },error:(err)=>{
        console.log(err)
      }
    })
  }

  clearCart(){
    this.cart.clearCart().subscribe({
      next:(res)=>{
        this.getCart();
      }
    })
  }


  ngOnInit():void{
    this.getCart()

  }

}
