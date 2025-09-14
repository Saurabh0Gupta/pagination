import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.css'
})
export class PaginationComponent {
  @Input() totalProduct: number = 0;
  @Input() pageNumber: number = 1;
  @Output() changePage = new EventEmitter();
  itemsPerPage: number = 5;

  get totalPages(): number {
    return Math.ceil(this.totalProduct / this.itemsPerPage);
  }

  nextButton(){
    if(this.pageNumber){
      this.pageNumber++;
      this.changePage.emit(this.pageNumber);
    }
  }

  previousButton(){
    if(this.pageNumber){
      this.pageNumber--;
      this.changePage.emit(this.pageNumber);
    }
  }
}
