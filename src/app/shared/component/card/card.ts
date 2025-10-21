import { CurrencyPipe, DatePipe, JsonPipe, UpperCasePipe } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OnSalePipe } from '../../pipe/on-sale-pipe';
import { CartService } from '../../../core/service/cart/cart-service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-card',
  standalone:true,
  imports: [RouterLink ,CurrencyPipe , OnSalePipe],
  templateUrl: './card.html',
  styleUrl: './card.scss'
})
export class Card {
  date = new Date();
@Input() productData:any;

private cart =inject(CartService)
private toastr = inject (ToastrService)

addProduct(id:string){
  this.cart.addProductToCart(id).subscribe({
    next:(res)=>{
      console.log(res)
      this.cart.cartNumber.next(res.numOfCartItems)
      this.toastr.success(res.message,"success")
    },error:(err)=>{
      console.log(err)
      this.toastr.error(err.error.message,"Error")
    }
  })
}

}
