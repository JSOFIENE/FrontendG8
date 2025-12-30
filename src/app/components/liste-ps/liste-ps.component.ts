import { Component, ElementRef, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { PlayStation } from 'src/app/models/PlayStation';
import { PsService } from 'src/app/services/ps.service';

@Component({
  selector: 'app-liste-ps',
  templateUrl: './liste-ps.component.html',
  styleUrls: ['./liste-ps.component.css']
})
export class ListePsComponent implements OnInit {
  searchText = ""; 
  Bps : any;
  ps: any;

  psForm = this.fb.group({
    id: [''],
    name: [''],
    description: ['']
  });

  constructor(private psService : PsService ,
    private elementRef: ElementRef,private fb: FormBuilder) { 

      this.psService.ListePs().subscribe(
        data=>{this.Bps=data
              },err=>{  console.error(err)}
             );
    }

    Search(){
     
      if(this.searchText!== ""){
        let searchValue = this.searchText.toLocaleLowerCase();
       
        this.Bps = this.Bps.filter((p:any) =>{
          return p.id.toString().toLocaleLowerCase().match(searchValue )||
                 p.name.toLocaleLowerCase().match(searchValue )||
                 p.description.toLocaleLowerCase().match(searchValue )   
          ;
                 
              });
              
              
            }
            else { 
              this.psService.ListePs().subscribe(
                data=>{this.Bps=data
                      },err=>{  console.error(err)}
                     );
              
            } 
        }
  

    public SupprimerLignePs(id: number){
      let message = confirm ("Vous êtes sûre de vouloire supprimer?   "  + id);
      if (message==true) {
          this.psService.DeletePsbyId(id).subscribe(
          data=>{
            this.psService.ListePs().subscribe(
              data=>{this.Bps=data
                    },err=>{  console.error(err)}
                   );
            /* this.Bps.splice(
              this.Bps.indexOf(id), 1 ); */
                },
                err=>{  console.error(err)});
              }
              }


       AfficherLignePs(p:PlayStation) {
        this.psForm.patchValue({
          id:p.id.toString(),
          name:p.name,
          description:p.description,
            });
      }

      ModifierLignePs(){
        this.ps=this.psForm.value;
        this.psService.CreatePs(this.ps).subscribe(
          data=>{
            this.psService.ListePs().subscribe(
              data=>{this.Bps=data
                    },err=>{  console.error(err)}
                   );
               },err=>{  console.error(err)});
        
         }

      onSubmit() {
        // TODO: Use EventEmitter with form value
        console.warn(this.psForm.value);
      }

  ngOnInit(): void {
    var s = document.createElement("script");
     s.type = "text/javascript";
     s.src = "../assets/js/main.js";
     this.elementRef.nativeElement.appendChild(s);
  }

}
