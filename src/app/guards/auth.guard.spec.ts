import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  provideRouter,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { User } from '../models/user.model';
import { ROUTE } from '../router/routes/route';
import { SessionUserService } from '../services/session/session-user.service';
import { authGuard } from './auth.guard';

describe('authGuard', () => {
  const userLogged = signal<User | null>(null);
  let router: Router;

  beforeEach(() => {
    userLogged.set(null);
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: SessionUserService, useValue: { userLogged } }],
    });
    router = TestBed.inject(Router);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  function runGuard() {
    return TestBed.runInInjectionContext(() =>
      authGuard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot),
    );
  }

  it('allows an authenticated user', () => {
    userLogged.set(
      new User({
        id: '1',
        firstName: 'Ada',
        lastName: 'Lovelace',
        email: 'ada@example.test',
        code: 'ada',
      }),
    );

    expect(runGuard()).toBe(true);
  });

  it('redirects an unauthenticated user to the public area', () => {
    const result = runGuard();

    expect(result).toBeInstanceOf(UrlTree);
    if (!(result instanceof UrlTree)) {
      throw new Error('Expected the unauthenticated guard to return a UrlTree.');
    }

    expect(router.serializeUrl(result)).toBe(`/${ROUTE.PUBLIC.BASE_PATH}`);
  });
});
