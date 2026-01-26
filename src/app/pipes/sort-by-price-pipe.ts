import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'sortByPrice',
})
export class SortByPricePipe implements PipeTransform {

  transform(products: any[], order: 'asc' | 'desc' = 'asc'): any[] {
    if (!products) return [];
      return products.sort((a: any, b: any) => {
        if (order === 'asc') {
          return a.price - b.price; 
        } else {
          return b.price - a.price; 
        }
      });
  }

}

