import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { InventoryStore } from 'src/app/shared/store/invetory-store';

@Component({
  selector: 'app-movements',
  standalone: true,
  imports: [CommonModule,MatTableModule,MatPaginatorModule,MatSelectModule,MatFormFieldModule,MatCardModule,MatButtonModule, MatMenuModule, MatIconModule],
  templateUrl: './movements.component.html',
  styleUrls: ['./movements.component.css']
})
export class MovementsComponent {
displayedColumns: string[] = ['Id','Nombre','Tipo','Razon','Cantidad','Fecha']
store = inject(InventoryStore);

ngOnInit(){
  this.store.loadByCategory('Deporte',0,100);
}
  onPageChange(event: PageEvent){
    this.store.pageM.set(event.pageIndex);
    this.store.sizeM.set(event.pageSize);
    this.store.loadHistoryById(this.store.productId(),this.store.pageM(),this.store.sizeM());
  }
  onCategoryChange(category:string){
    this.store.category.set(category);
    this.store.loadByCategory(category,0,100);
    }
  onProductChange(productId:number){
    console.log(productId);
    this.store.productId.set(productId);
    this.store.loadHistoryById(this.store.productId(),0,5);
  }
}
