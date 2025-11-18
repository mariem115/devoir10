import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const voyageGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Check if user is logged in
  if (!authService.isloggedIn) {
    router.navigate(['/login']);
    return false;
  }

  // Check if user is admin
  if (!authService.isAdmin()) {
    router.navigate(['/forbidden']);
    return false;
  }

  return true;
};
    