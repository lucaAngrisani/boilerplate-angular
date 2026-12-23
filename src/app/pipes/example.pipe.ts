import { Pipe, type PipeTransform } from '@angular/core';

@Pipe({
  name: 'example',
})
export class ExamplePipe implements PipeTransform {
  transform(): string {
    return 'Exampled';
  }
}
