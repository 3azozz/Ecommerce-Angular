import { Component } from '@angular/core';
import { FlowbiteService } from '../../../core/service/flowbite-service';
import { initFlowbite } from 'flowbite';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { Loginservice } from '../../../core/service/auth/loginservice';
import { CartService } from '../../../core/service/cart/cart-service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar {
  isLogedIn!:boolean;
  cartNumber:number=0;
  constructor(private flowbiteService: FlowbiteService,private cart:CartService,private LoginService:Loginservice) {}

  ngOnInit(): void {

    this.LoginService.userData.subscribe({
      next:(res)=>{
        if(res !== null){
          this.isLogedIn = true;
        }else{
          this.isLogedIn=false;
        }
      }
    })
    this.cart.cartNumber.subscribe({
      next:(res)=>{
        console.log(res)
        this.cartNumber = res
      }
    })


  
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
  }

  signout(){
    this.LoginService.logOut();
  }
}
