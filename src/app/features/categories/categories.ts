import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { CategoriesService } from '../../core/service/categories/categories-service';
import { MainSlider } from "../main-slider/main-slider";
import { CategorySlider } from "../category-slider/category-slider";

@Component({
  selector: 'app-categories',
  imports: [CategorySlider],
  templateUrl: './categories.html',
  styleUrl: './categories.scss'
})
export class Categories implements OnInit {
 private category = inject(CategoriesService)

 dataList:WritableSignal<any[]> = signal([]);
ngOnInit(): void{
  this.getAllCategories()
}


 getAllCategories(){
  this.category.getAllCategories().subscribe({
    next:(res)=>{
      console.log(res.data)
      this.dataList.set(res.data)
    },
    error:(err)=>{

    }
  })
 }
}
