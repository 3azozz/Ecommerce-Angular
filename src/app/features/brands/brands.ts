import {
  Component,
  inject,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { NgxPaginationModule } from 'ngx-pagination';
import { BrandService } from '../../core/service/brands/brand-service';

@Component({
  selector: 'app-brands',
  imports: [NgxPaginationModule],
  templateUrl: './brands.html',
  styleUrl: './brands.scss',
})
export class Brands implements OnInit {
  private readonly brandService = inject(BrandService);


  brandList: WritableSignal<any[]> = signal([]);
  p: WritableSignal<number> = signal(1);
  limit: WritableSignal<number> = signal(10);
  results: WritableSignal<number> = signal(0);

  ngOnInit(): void {
    this.getAllBrands();
  }

  getAllBrands(pageNo: number = 1): void {
    this.brandService.getAllBrands(pageNo).subscribe({
      next: (res) => {
        this.brandList.set(res.data);
        this.p.set(res.metadata.currentPage);
        this.limit.set(res.metadata.limit);
        this.results.set(res.results);
      },
      error: (err) => console.error(err),
    });
  }
}
