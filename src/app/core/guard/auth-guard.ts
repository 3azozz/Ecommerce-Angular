import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { Loginservice } from '../service/auth/loginservice';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(Loginservice); 
  const router = inject(Router);

  if (auth.userData.getValue() !== null) {
    return true;
  } else {
    return router.parseUrl('/login');
  }
};
