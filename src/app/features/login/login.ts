import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Loginservice } from '../../core/service/auth/loginservice';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'] 
})
export class Login {
  errorMsg: string = '';
  isLoading = false;

  private _Loginservice = inject(Loginservice);
  private router = inject(Router);
  private cookieService = inject(CookieService);

  loginForm = new FormGroup({
    email: new FormControl(null, [Validators.required, Validators.email]),
    password: new FormControl(null, [Validators.required, Validators.pattern(/^\w{6,}$/)]),
  });

  submitData() {
    this.isLoading = true;

    if (this.loginForm.valid) {
      this._Loginservice.sendForm(this.loginForm.value).subscribe({
        next: (res) => {
          console.log(res);
          if (res.message === 'success') {
           
            this.cookieService.set('token', res.token, undefined, '/');

            
            this.isLoading = false;
            this.router.navigate(['/home']);
          }
        },
        error: (err) => {
          console.log(err.error.message);
          this.errorMsg = err.error.message;
          this.isLoading = false;
        }
      });
    } else {
      this.loginForm.markAllAsTouched();
      this.isLoading = false;
    }
  }
}
