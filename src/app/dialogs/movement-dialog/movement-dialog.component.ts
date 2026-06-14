import { Component,Inject,inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { Movement } from 'src/app/shared/models/Movement';
import { MatInputModule } from '@angular/material/input';
import { Product } from 'src/app/shared/models/product';

@Component({
  selector: 'app-movement-dialog',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule,MatInputModule,MatFormFieldModule,MatSelectModule,MatButtonModule,MatDialogModule],
  templateUrl: './movement-dialog.component.html',
  styleUrls: ['./movement-dialog.component.css']
})
export class MovementDialogComponent {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<MovementDialogComponent>);
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: Product
  ) {
    
    
  }
  ngOnInit(){
    this.form.patchValue({
      productId:this.data.id
    })
    
  }
form = this.fb.group({
    productId: [0, Validators.required],
    type: ['', Validators.required],
    quantity: [0, Validators.required],
    reason:['']
  });
  
  save() {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value);
    }
  }

  close() {
    this.dialogRef.close();
  }
}
