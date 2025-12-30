 import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MembreService } from 'src/app/services/membre.service';
import { TableService } from 'src/app/services/table.service';



@Component({
  selector: 'app-form-table',
  templateUrl: './form-table.component.html',
  styleUrls: ['./form-table.component.css']
})



export class FormTableComponent implements OnInit {
 

  tableForm :FormGroup
  table:any;
  
  
  
  constructor(private fb: FormBuilder,
    private cdr:ChangeDetectorRef,
    private tableService:TableService ) {
      this.tableForm = this.fb.group({
        name: ['', Validators.required],
        description: [''],
        codebox: [''],   
        tv_table: [0],     
        
      });
    }
  ngOnInit(): void {
   
  }

  AjouterTable() {
    this.table = this.tableForm.value;
    this.table.tv_table = this.table.tv_table ? 1 : 0;
    return this.tableService.CreateTable(this.table).subscribe(
      (data) => {
        this.table=data;},
      (err) => {
        console.error(err);
      }
    );
  }
  
  onSubmit() {
    
    console.warn(this.tableForm.value);
  }


  effacer() {
    this.tableForm.reset();
    this.table=null;
    
  }

 
}
