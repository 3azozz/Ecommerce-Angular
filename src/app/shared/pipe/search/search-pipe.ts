import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search'
})
export class SearchPipe implements PipeTransform {

  transform(ProductList :any[],productTitle:String): any {
    return ProductList.filter((product)=>{
      return product.title.toUpperCase().includes(productTitle.toUpperCase())
    });
  }

}
