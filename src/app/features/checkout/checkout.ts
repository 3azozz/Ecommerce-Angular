import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CheckoutServices } from '../../core/service/checkout/checkout-services';
import { ActivatedRoute, Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss'
})
export class Checkout implements OnInit {
  errorMsg: string = '';
  isLoading = false;
  cardId!: string | null;

  private checkOut = inject(CheckoutServices);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private cookieService = inject(CookieService);

  checkOutForm = new FormGroup({
    details: new FormControl(null, [Validators.required]),
    phone: new FormControl(null, [Validators.required]),
    city: new FormControl(null, [Validators.required]),
  });

  ngOnInit(): void {
    this.route.paramMap.subscribe({
      next: (res) => {
        this.cardId = res.get('id');
      }
    });
  }

  submitData(): void {
    if (!this.cardId) {
      this.errorMsg = 'Missing cart ID.';
      return;
    }

    this.isLoading = true;

    if (this.checkOutForm.valid) {
      this.checkOut.CheckoutSession(this.checkOutForm.value, this.cardId).subscribe({
        next: (res) => {
          console.log(res);
          this.isLoading = false;

          
          if (res.status === 'success' && res.session?.url) {
            
            window.location.href = res.session.url;
          } else {
            this.errorMsg = 'Checkout session failed. Please try again.';
          }
        },
        error: (err) => {
          this.errorMsg = err.error?.message || 'Something went wrong.';
          this.isLoading = false;
        }
      });
    } else {
      this.checkOutForm.markAllAsTouched();
      this.isLoading = false;
    }
  }
}
