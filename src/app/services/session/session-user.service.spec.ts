import { TestBed } from '@angular/core/testing';
import { User } from '../../models/user.model';
import { SESSION_KEY } from '../../shared/session.key';
import { SessionStorageService } from './session-storage.service';
import { SessionUserService } from './session-user.service';

describe('SessionUserService', () => {
  let service: SessionUserService;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [SessionUserService, SessionStorageService],
    });
    service = TestBed.inject(SessionUserService);
  });

  afterEach(() => {
    sessionStorage.clear();
  });

  it('stores the current user and exposes it through its signal', () => {
    const user = new User({
      id: '1',
      firstName: 'Ada',
      lastName: 'Lovelace',
      email: 'ada@example.test',
      code: 'ada',
    });

    service.setCurrentUser(user);

    expect(service.userLogged()).toBe(user);
    expect(JSON.parse(sessionStorage.getItem(SESSION_KEY.KEY_USER) ?? 'null')).toMatchObject({
      id: '1',
      email: 'ada@example.test',
    });
  });

  it('removes the current user from state and session storage', () => {
    service.setCurrentUser(
      new User({
        id: '1',
        firstName: 'Ada',
        lastName: 'Lovelace',
        email: 'ada@example.test',
        code: 'ada',
      }),
    );

    service.removeUser();

    expect(service.userLogged()).toBeNull();
    expect(sessionStorage.getItem(SESSION_KEY.KEY_USER)).toBeNull();
  });
});
