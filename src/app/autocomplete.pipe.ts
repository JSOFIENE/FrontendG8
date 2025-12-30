import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'autocomplete'
})
export class AutocompletePipe implements PipeTransform {

  transform(users: string[], value: string): string[] {
    return users.filter(user => user.toLowerCase().includes(value.toLowerCase()));
  }

}
