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
  selector: 'app-alerts',
  standalone: true,
  imports: [CommonModule,MatTableModule,MatPaginatorModule,MatSelectModule,MatFormFieldModule,MatCardModule,MatButtonModule, MatMenuModule, MatIconModule],
  templateUrl: './alerts.component.html',
  styleUrls: ['./alerts.component.css']
})
export class AlertsComponent {
  store=inject(InventoryStore);
  displayedColumns: string[] = ['Id','Nombre','Stock','minStock','severity']
  ngOnInit(){
    this.store.loadAllAlerts(0,5);
  }
  onPageChange(event: PageEvent){
      this.store.pageM.set(event.pageIndex);
      this.store.sizeM.set(event.pageSize);
      this.store.loadAllAlerts(this.store.pageA(),this.store.sizeA());
    }
}
