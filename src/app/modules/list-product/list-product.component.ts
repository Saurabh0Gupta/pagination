import { Component } from '@angular/core';
import { DummyProductService } from '../../service/dummy-product.service';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule, NgFor } from '@angular/common';
import { PaginationComponent } from "../pagination/pagination.component";
import { Product } from '../../interface/product';

@Component({
  selector: 'app-list-Product',
  standalone: true,
  imports: [HttpClientModule, FormsModule, NgFor, CommonModule, PaginationComponent],
  templateUrl: './list-product.component.html',
  styleUrl: './list-product.component.css'
})
export class ListProductComponent {
  allProducts: Product[] = [];
  filteredProducts: Product[] = [];
  totalProducts: number = 0;
  pageNumber: number = 1;
  itemsPerPage: number = 5;

  constructor(private _dummyProducatService: DummyProductService) {
  }

  getProductList(){
    this._dummyProducatService.getProducts().subscribe(res => {
      if(res){
        this.allProducts = res?.products;
        this.totalProducts = res?.limit;
        this.showWithPagination();
      }
    });
  }

  ngOnInit(): void {
    this.getProductList();
  }

  showWithPagination(){
    this.filteredProducts = this.allProducts.slice(
      (this.pageNumber - 1) * this.itemsPerPage,
      this.pageNumber * this.itemsPerPage
    );
  }

  changePage(pageNumber: number) {
    this.pageNumber = pageNumber; 
    this.filteredProducts = this.allProducts.slice(
      (pageNumber - 1) * this.itemsPerPage,
      pageNumber * this.itemsPerPage
    );
  }
  
  getStars(rating?: number): string {
    if (rating == null) return '☆☆☆☆☆';
    const fullStars = Math.floor(rating);
    return '★'.repeat(fullStars) + '☆'.repeat(5 - fullStars);
  }
  
  getFixedRating(rating?: number): string {
    return rating != null ? rating.toFixed(1) : '0.0';
  }
}
