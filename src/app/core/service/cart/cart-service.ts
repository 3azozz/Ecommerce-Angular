import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { BehaviorSubject, Observable } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';
import { Loginservice } from '../auth/loginservice';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  cartNumber:BehaviorSubject<number> = new BehaviorSubject<number>(0);

  constructor (private http:HttpClient,private cookies:CookieService,private login:Loginservice){


    if(this.login.userData.getValue() !== null){
     this.getCartProducts().subscribe({
      next:(res)=>{
        this.cartNumber.next(res.numOfCartItems)
      }
    })
  }
    }
    



   addProductToCart(productId:string):Observable<any>{
    return this.http.post(`${environment.baseUrl}cart`,
      {
    "productId":productId
}
      ,{
      headers:{token:this.cookies.get('token')}
    })
    
   }
      getCartProducts():Observable<any>{
    return this.http.get(`${environment.baseUrl}cart`,{
      headers:{token:this.cookies.get('token')}
    })
    
   }
   updateProductToCart(count:number,productId:string):Observable<any>{
    return this.http.put(`${environment.baseUrl}cart/${productId}`,
      {
      count :count
     }
      ,{
      headers:{token:this.cookies.get('token')}
    })
    
   }
   deleteProductToCart(productId:string):Observable<any>{
    return this.http.delete(`${environment.baseUrl}cart/${productId}`
      ,{
      headers:{token:this.cookies.get('token')}
    })
    
   }
   clearCart():Observable<any>{
    return this.http.delete(`${environment.baseUrl}cart`
      ,{
      headers:{token:this.cookies.get('token')}
    })
    
   }
}
