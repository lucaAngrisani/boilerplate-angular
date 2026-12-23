import { inject, Injectable } from '@angular/core';
import { LANG } from '../enums/lang.enum';
import { TranslateService } from '@ngx-translate/core';

@Injectable({ providedIn: 'root' })
export class LangService {
  private readonly translateSvc = inject(TranslateService);
  use(lang: LANG) {
    return this.translateSvc.use(lang);
  }
}
