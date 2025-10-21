import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../core/service/products/product-service';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../core/service/cart/cart-service';

@Component({
  selector: 'app-product-details',
  imports: [CarouselModule],
  templateUrl: './product-details.html',
  styleUrls: ['./product-details.scss']
})
export class ProductDetails {
  private productService = inject(ProductService);
  private activated = inject(ActivatedRoute);

  dataDetails: any;
  Id!: string | null;

  ngOnInit(): void {
    this.activated.paramMap.subscribe({
      next: (paramMap) => {
        this.Id = paramMap.get('id');
        if (this.Id) {
          this.getData(this.Id);
        }
      }
    });
  }

  getData(id: string): void {
    this.productService.getProductDetails(id).subscribe({
      next: (res) => {
        this.dataDetails = res.data;
      },
      error: (err) => {
        console.error('Error fetching product details:', err);
      }
    });
  }

   customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: false,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    navText: ['prev', 'next'],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 3
      }
    },
    nav: true
  }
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

