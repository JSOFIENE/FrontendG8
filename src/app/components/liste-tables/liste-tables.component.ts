import { Component, ElementRef, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { PlayStation } from 'src/app/models/PlayStation';
import { Table } from 'src/app/models/table';
import { PsService } from 'src/app/services/ps.service';
import { TableService } from 'src/app/services/table.service';

@Component({
  selector: 'app-liste-tables',
  templateUrl: './liste-tables.component.html',
  styleUrls: ['./liste-tables.component.css']
})
export class ListeTablesComponent implements OnInit {
  searchText = ""; 
  Btable : any;
  table: any;

  tableForm = this.fb.group({
    id: [''],
    name: [''],
    description: [''],
    codebox:[''],
    tv_table:[0],
  });
  

  constructor(private tableService : TableService ,
    private elementRef: ElementRef,private fb: FormBuilder) { 

      this.tableService.ListeTable().subscribe(
        data=>{this.Btable=data
              },err=>{  console.error(err)}
             );
    }


    Search(){
     
      if(this.searchText!== ""){
        let searchValue = this.searchText.toLocaleLowerCase();
       
        this.Btable = this.Btable.filter((p:any) =>{
          return p.id.toString().toLocaleLowerCase().match(searchValue )||
                 p.name.toLocaleLowerCase().match(searchValue )||
                 p.description.toLocaleLowerCase().match(searchValue ) ||  
                 p.codebox.toLocaleLowerCase().match(searchValue )
          ;
                 
              });
              
              
            }
            else { 
              this.tableService.ListeTable().subscribe(
                data=>{this.Btable=data
                      },err=>{  console.error(err)}
                     );
              
            } 
        }
  

    public SupprimerLigneTable(id: number){
      let message = confirm ("Vous êtes sûre de vouloire supprimer?  "  + id);
      
      
      if (message==true) {
        
          this.tableService.DeleteTablebyId(id).subscribe(
          data=>{
            this.tableService.ListeTable().subscribe(
              data=>{this.Btable=data
                    },err=>{  console.error(err)}
                   );
            /* this.Btable.splice(
              this.Btable.indexOf(id), 1 ); */
                },
                err=>{  console.error(err)});

              }
       }

       AfficherLigneTable(p:Table) {
        this.tableForm.patchValue({
          id:p.id.toString(),
          name:p.name,
          description:p.description,
          codebox:p.codebox.toString(),
          tv_table:p.tv_table
          
            });
      }

      ModifierLigneTable(){
        this.table=this.tableForm.value;
        this.tableService.CreateTable(this.table).subscribe(
          data=>{
            this.tableService.ListeTable().subscribe(
              data=>{this.Btable=data
                    },err=>{  console.error(err)}
                   );
               },err=>{  console.error(err)});
        
         }

      onSubmit() {
        // TODO: Use EventEmitter with form value
        console.warn(this.tableForm.value);
      }

  ngOnInit(): void {
    var s = document.createElement("script");
     s.type = "text/javascript";
     s.src = "../assets/js/main.js";
     this.elementRef.nativeElement.appendChild(s);
  }

}
