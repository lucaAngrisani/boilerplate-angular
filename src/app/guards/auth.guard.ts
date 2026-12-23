import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { SessionUserService } from '../services/session/session-user.service';
import { ROUTE } from '../router/routes/route';

export const authGuard: CanActivateFn = () => {
  const router: Router = inject(Router);
  const sessionUserService: SessionUserService = inject(SessionUserService);

  if (sessionUserService.userLogged()) {
    return true;
  }

  return router.createUrlTree([ROUTE.PUBLIC.BASE_PATH]);
};
