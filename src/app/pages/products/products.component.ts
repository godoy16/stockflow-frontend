import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatTableModule} from '@angular/material/table';
import { InventoryStore } from 'src/app/shared/store/invetory-store';
import { PageEvent,MatPaginatorModule  } from '@angular/material/paginator';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatCardModule} from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';
import {MatMenuModule} from '@angular/material/menu';
import {MatButtonModule} from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MovementDialogComponent } from 'src/app/dialogs/movement-dialog/movement-dialog.component';
import { Movement } from 'src/app/shared/models/Movement';
import { Product } from 'src/app/shared/models/product';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule,MatTableModule,MatPaginatorModule,MatSelectModule,MatFormFieldModule,MatCardModule,MatButtonModule, MatMenuModule, MatIconModule],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent {
  store = inject(InventoryStore);
  displayedColumns: string[] = ['Nombre','SKU','Categoria','Total Existencia','Precio Unitario','Acciones']
  movementSave!:Movement;
  constructor(private dialog: MatDialog) {}
  ngOnInit(){
    this.store.loadByCategory('Deporte',0,5);
  }
  onPageChange(event: PageEvent){
    this.store.page.set(event.pageIndex);
    this.store.size.set(event.pageSize);
    this.store.loadByCategory(this.store.category(),this.store.page(),this.store.size());
  }
  onCategoryChange(category:string){
    this.store.category.set(category);
    this.store.changeCategory(category);
  }
  openDialog(product: Product) {
  const ref = this.dialog.open(MovementDialogComponent, {
    width: '400px',
    data: product
  });

  ref.afterClosed().subscribe(result => {
    if (result) {
      console.log('Movimiento creado:', result);
       this.movementSave = result as Movement;
       this.store.addMovement(this.movementSave);
    } 
  });
}
}
