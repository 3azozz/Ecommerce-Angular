import { Component, inject } from '@angular/core';
import {AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators}   from '@angular/forms'
import { Sign } from '../../core/service/auth/sign';
import { error } from 'console';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-up',
  imports: [ReactiveFormsModule],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.scss'
})
export class SignUp {

  errorMsg:string = ''
  isLoading!:boolean;
  private  _signUp  =inject(Sign)
  private router =inject(Router)
  registerForm = new FormGroup({
    name: new FormControl(null, [Validators.required,Validators.minLength(2),Validators.maxLength(20)]),
    email: new FormControl(null,[Validators.required,Validators.email]),
    phone: new FormControl(null,[Validators.required,Validators.pattern(/^01[0125][0-9]{8}$/)]),
    password: new FormControl(null,[Validators.required,Validators.pattern(/^\w{6,}$/)]),
    rePassword: new FormControl(null,[Validators.required]),
  },{validators:this.confirmPassword})

  confirmPassword(group:AbstractControl){
    let password = group.get('password')?.value;
    let rePassword = group.get('rePassword')?.value;
    if(password=== rePassword){
return null
    }else{
      return {mismatch:true}
    }
  }


  submitData(){
    this.isLoading = true;

    if(this.registerForm.valid){
      this._signUp.sendRegisterForm(this.registerForm.value).subscribe(
{
  next:(res)=>{
console.log(res)
if(res.message == 'success'){
  this.isLoading = false;
  this.router.navigate(['/login'])

}
  },
  error:(error)=>{
console.log(error.error.message)
   this.errorMsg = error.error.message;
   this.isLoading = false;
  }
}
      )
    }else{
this.registerForm.markAllAsTouched();
    }
  }
}
