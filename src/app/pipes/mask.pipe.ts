import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mask'
})
export class MaskPipe implements PipeTransform {

  transform(value: string, mask: string): string {
    if (!value) return '';
    
    let i = 0;
    const valueStr = value.replace(/\D/g, ''); 

    return mask.replace(/0/g, () => valueStr[i++] || ''); 
  }
}
