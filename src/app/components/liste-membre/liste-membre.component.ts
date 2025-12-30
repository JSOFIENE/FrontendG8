import { ChangeDetectorRef, Component, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Membre } from 'src/app/models/membre';
import { MembreService } from 'src/app/services/membre.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ModalRechargeComponent } from '../modal-recharge/modal-recharge.component';

@Component({
  selector: 'app-liste-membre',
  templateUrl: './liste-membre.component.html',
  styleUrls: ['./liste-membre.component.css']
})



export class ListeMembreComponent {

  searchText = "";

  Bmemb :any;
  memb :any;
 
  membreForm = this.fb.group({
    id: [''],
    nom: ['', Validators.required],
    tel: [' ',],
    solde: ['', ]
  });
  closebutton: any;

  constructor(private elementRef: ElementRef,
    private membreservice :MembreService,
    private fb: FormBuilder,
    private modalService: NgbModal,
    private cdr: ChangeDetectorRef,) {
      this.membreservice.ListeMembre().subscribe(
        data=>{this.Bmemb=data;
          
              },err=>{  console.error(err)}
             );
     
     }
     
     Search(){
     
       if(this.searchText!== ""){
         let searchValue = this.searchText.toLocaleLowerCase();
        
         this.Bmemb = this.Bmemb.filter((memb:any) =>{
           return memb.id.toString().toLocaleLowerCase().match(searchValue )||
                  memb.nom.toLocaleLowerCase().match(searchValue )||
                  memb.tel?.toLocaleLowerCase().match(searchValue )
           ;
                  
               });
               
               
             }
             else { 
              this.membreservice.ListeMembre().subscribe(
                data=>{this.Bmemb=data;
                  
                      },err=>{  console.error(err)}
                     );
               
             } 
         }

  ngOnInit(): void {

    var s = document.createElement("script");
    s.type = "text/javascript";
    s.src = "../assets/js/main.js";
    this.elementRef.nativeElement.appendChild(s);

    
  }

  public SupprimerLigneMembre(id: number){
    let message = confirm ("Vous êtes sûre de vouloire supprimer?  "  + id);
    if (message==true) {
        this.membreservice.DeleteMembrebyId(id).subscribe(
        data=>{
          this.membreservice.ListeMembre().subscribe(
            data=>{this.Bmemb=data;
              
                  },err=>{  console.error(err)}
                 );
          /* this.Bproduit.splice(
            this.Bproduit.indexOf(id), 1 ); */
              },
              err=>{  console.error(err)});
  
            }
     }

     AfficherLigneMembre(p:Membre) {
      this.membreForm.patchValue({
        id:p.id.toString(),
        nom:p.nom,
        tel:p.tel?.toString(),
        solde:p.solde?.toString(),
          });
    }

    ModifierLigneMembre(){
      this.memb=this.membreForm.value;
      
      this.membreservice.MajMembre(this.memb).subscribe(
        data=>{
          this.membreservice.ListeMembre().subscribe(
            data=>{this.Bmemb=data;
                },err=>{  console.error(err)}
                 );
             },err=>{  console.error(err)});
      
       }
       
       onSubmit() {
        // TODO: Use EventEmitter with form value
        console.warn(this.membreForm.value);
        this.cdr.detectChanges();
        this.membreForm.reset();
       
      }
  
      openModalRecharge(Membre: any) {
        const modalRef = this.modalService.open(ModalRechargeComponent);
        modalRef.componentInstance.Membre = Membre;
    
        modalRef.result.then((result) => {
          
          this.Bmemb.solde = result.solde;
          this.cdr.detectChanges();
        });
      }
    

}

