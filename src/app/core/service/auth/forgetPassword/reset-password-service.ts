import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment.development';
import { IForgetpassword, Ipassword, IResetpassword } from '../../../interface/ipassword';

@Injectable({
  providedIn: 'root'
})
export class ResetPasswordService {
  constructor(private http:HttpClient){}
    ForgetPassword(payload:IForgetpassword):Observable<any>{
      return this.http.post(`${environment.baseUrl}auth/forgotPasswords`,payload)
    }
    resetCode(payload:IResetpassword):Observable<any>{
      return this.http.post(`${environment.baseUrl}auth/verifyResetCode`,payload)
    }
    resetPassword(payload:Ipassword):Observable<any>{
      return this.http.put(`${environment.baseUrl}auth/resetPassword`,payload)
    }
}
