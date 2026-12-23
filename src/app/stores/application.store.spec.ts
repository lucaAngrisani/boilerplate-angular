import { TestBed } from '@angular/core/testing';
import { LANG } from '../enums/lang.enum';
import { THEME } from '../enums/theme.enum';
import { LangService } from '../services/lang.service';
import { ApplicationStore } from './application.store';

describe('ApplicationStore', () => {
  let store: InstanceType<typeof ApplicationStore>;
  const langService = { use: vi.fn() };

  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
    TestBed.configureTestingModule({
      providers: [ApplicationStore, { provide: LangService, useValue: langService }],
    });
    store = TestBed.inject(ApplicationStore);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('updates and persists theme preferences', () => {
    store.setTheme(THEME.DARK);

    expect(store.themeSelected()).toBe(THEME.DARK);
    expect(JSON.parse(localStorage.getItem('app_session_v1') ?? 'null')).toEqual({
      prefs: { theme: THEME.DARK, lang: LANG.EN },
    });
  });

  it('delegates language changes and updates the selected language', () => {
    store.setLang(LANG.IT);

    expect(langService.use).toHaveBeenCalledWith(LANG.IT);
    expect(store.langSelected()).toBe(LANG.IT);
  });

  it('hydrates supported preferences from local storage', () => {
    localStorage.setItem(
      'app_session_v1',
      JSON.stringify({ prefs: { theme: THEME.DARK, lang: LANG.IT } }),
    );

    store.hydrate();

    expect(store.themeSelected()).toBe(THEME.DARK);
    expect(store.langSelected()).toBe(LANG.IT);
  });

  it('falls back to defaults for unsupported persisted preferences', () => {
    localStorage.setItem(
      'app_session_v1',
      JSON.stringify({ prefs: { theme: 'unknown', lang: 'fr' } }),
    );

    store.hydrate();

    expect(store.themeSelected()).toBe(THEME.LIGHT);
    expect(store.langSelected()).toBe(LANG.EN);
  });
});
