import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { mouvement } from 'src/app/models/mouvement';
import { MembreService } from 'src/app/services/membre.service';
import { MouvementService } from 'src/app/services/mouvement.service';
import { paramprixService } from 'src/app/services/paramPrix.service';
import { StorageService } from 'src/app/services/storage.service';

@Component({
  selector: 'app-form-membre',
  templateUrl: './form-membre.component.html',
  styleUrls: ['./form-membre.component.css'],
  providers:[FormsModule,ReactiveFormsModule]
})
export class FormMembreComponent implements OnInit {
  membreForm :FormGroup
  membre:any;
  MntRecharge: any;
  MntBonus: any;
  NouveauSolde: any;
  unamePattern = "^[a-z0-9_-]{8,15}$";
  MntMinRecharge: any;
  TauxBonus: any;
  mvt: mouvement = new mouvement();
  userId: number = 0;
  dateses: any;

  constructor(
    private paramprixService :paramprixService,
    private fb: FormBuilder,
    private cdr:ChangeDetectorRef,
    private membreService:MembreService,
    private storageService: StorageService,
    private mouvementService: MouvementService, ) {
      this.membreForm = this.fb.group({
        nom: ['', Validators.required],
        tel: [''],
        recharge: [''],
        bonus: [''],
        solde: [''],
        username:['', Validators.pattern(this.unamePattern)],
        
      });
    }

/*     get username() {
      return this.membreForm.get('username');
 }  */

  ngOnInit(): void {

    let uss = this.storageService.currentUser;
    let ses = this.storageService.currentSession;
    this.userId = uss.id;
    this.dateses = ses.dateses;
/*     this.paramprixService.AvoirPrixById(7).subscribe(
      (data) => {
        this.MntMinRecharge=data;
      
       
        this.paramprixService.AvoirPrixById(9).subscribe(
          (data) => {
            this.TauxBonus=data;
           if (this.MntRecharge !=0 && this.MntRecharge !=null){
            this.MntBonus=this.MntRecharge * this.TauxBonus; 
          }           
          },
          (err) => {
            console.error(err);
          }
        );
        
      },
      (err) => {
        console.error(err);
      }
    );
   


    this.membreForm.get("recharge")?.valueChanges.subscribe(val=>{
     
      this.MajNouvSolde(val)
    }) */
  }

  AjouterMembre() {
    this.membre = this.membreForm.value;
    return this.membreService.AddMembre(this.membre).subscribe(
      (data) => {
        this.membre=data;
},
      (err) => {
        console.error(err);
      }
    );
  }
  
  onSubmit() {
    console.warn(this.membreForm.value);
  }



  MajNouvSolde(recharge?:any) {
    
    if (recharge != 0 && recharge!=null ) {
      this.MntBonus=recharge * this.TauxBonus;
      this.NouveauSolde=this.MntBonus+recharge;
      this.MntRecharge=recharge;
      this.membreForm.get("bonus")?.patchValue(this.MntBonus);
      this.membreForm.get("solde")?.patchValue(this.NouveauSolde);
      this.membreForm.get("recharge")?.patchValue(this.MntRecharge);


    
      this.cdr.detectChanges()
    }else{
      this.membreForm.get("bonus")?.patchValue(0);
      this.membreForm.get("solde")?.patchValue(0);

    }

  }
  effacer() {
    this.membreForm.reset();
    this.membre=null;
  }
}
