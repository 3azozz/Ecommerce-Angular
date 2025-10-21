import { HttpClient } from '@angular/common/http';
import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { jwtDecode, JwtPayload } from 'jwt-decode';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class Loginservice {
  userData: BehaviorSubject<null | JwtPayload> = new BehaviorSubject<null | JwtPayload>(null);

  constructor(
    private http: HttpClient,
    private router: Router,
    private cookies: CookieService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
   
    if (isPlatformBrowser(this.platformId) && this.cookies.get('token')) {
      this.decodedUserData();
    }
  }


  sendForm(payload: object): Observable<any> {
    return this.http.post(`${environment.baseUrl}auth/signin`, payload).pipe(
      tap((res: any) => {
        if (res.token) {
       
          this.cookies.set('token', res.token, undefined, '/');
          this.decodedUserData();
        }
      })
    );
  }


  decodedUserData() {
    if (isPlatformBrowser(this.platformId)) {
      const token = this.cookies.get('token');
      if (token) {
        const decoded = jwtDecode<JwtPayload>(token);
        console.log('Decoded token:', decoded);
        this.userData.next(decoded);
      }
    }
  }

  
  logOut() {
    if (isPlatformBrowser(this.platformId)) {
      this.cookies.delete('token', '/'); 
      this.userData.next(null);
      this.router.navigate(['/login']);
      console.log('✅ Token cookie deleted successfully');
    }
  }
}
