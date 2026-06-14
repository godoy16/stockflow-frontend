import { inject, Injectable, signal,computed,effect } from "@angular/core";
import { ProductService } from "../services/product.service";
import { Product } from "../models/product";
import { MovementService } from "../services/movements.service";
import { Alert } from "../models/alert";
import { AlertService } from "../services/alert.service";
import { Movement } from "../models/Movement";

@Injectable({
    providedIn:'root'
})
export class InventoryStore{
    private productService = inject(ProductService);
    private movementService= inject(MovementService);
    private alertService = inject(AlertService);
    products= signal<Product[]>([]);
    movements= signal<Movement[]>([]);
    alerts=signal<Alert[]>([]);;
    productId = signal(0);
    totalItems = signal(0);
    totalItemsM = signal(0);
    totalItemsA = signal(0);
    totalPages=signal(0);
    page = signal(0);
    size=signal(0);
    pageM = signal(0);
    sizeM=signal(0);
    pageA = signal(0);
    sizeA=signal(0);
    category = signal<string>('Deporte');

    loading = signal(false);
    loadingM = signal(false);
    loadingA = signal(false);

    isEmpty = computed(()=>!this.loading&& this.products.length==0);
    isAlertEnty=computed(()=>!this.loadingA && this.alerts.length==0);
    loadByCategory(category?: string, page = 0, size = 5) {

    this.loading.set(true);

    if (category) {
      this.category.set(category);
    }

    this.page.set(page);
    this.size.set(size);
    
    this.productService.getByCategory(this.category(), page, size)
      .subscribe({
        next: (res) => {
          this.products.set(res.content);
          this.totalItems.set(res.totalElements);
          this.totalPages.set(res.totalPages);
          this.loading.set(false);
        },
        error: (err) => {
          console.error(err);
          this.loading.set(false);
        }
      });
  }
  getProductById(id: number) {
    return this.productService.getById(id);
  }
  changeCategory(category:string){
    this.loadByCategory(category,0,this.size());
  }

  loadHistoryById(id: number, page = 0, size = 5) {

    this.loadingM.set(true);
    this.productId.set(id);
    this.pageM.set(page);
    this.sizeM.set(size);
    
    this.movementService.getHistoryById(id, page, size)
      .subscribe({
        next: (res) => {
          this.movements.set(res.content);
          this.totalItemsM.set(res.totalElements)
          this.loadingM.set(false);
        },
        error: (err) => {
          console.error(err);
          this.loadingM.set(false);
        }
      });
  }
  loadAllAlerts(page = 0, size = 5){
    this.loadingA.set(true);
    this.pageA.set(page);
    this.sizeA.set(size);
    this.alertService.getAllAlerts(page, size)
      .subscribe({
        next: (res) => {
          this.alerts.set(res.content);
          this.totalItemsA.set(res.totalElements)
          this.loadingA.set(false);
        },
        error: (err) => {
          console.error(err);
          this.loadingA.set(false);
        }
      });
  }
  addMovement(movement:Movement){
    this.loadingM.set(true);
    this.movementService.saveMovement(movement)
    .subscribe({
      next:(res)=>{
        this.loadByCategory(this.category(),this.page(),this.size());
        console.log("Guardado con exito:")
      },error:(error)=>{
        this.loadingM.set(false);
      }
    })
    
  }
}