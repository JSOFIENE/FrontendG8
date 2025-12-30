import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { mouvement } from 'src/app/models/mouvement';
import { DepenseService } from 'src/app/services/depense.service';
import { MouvementService } from 'src/app/services/mouvement.service';
import { StorageService } from 'src/app/services/storage.service';

@Component({
  selector: 'app-form-ajoutrecette',
  templateUrl: './form-ajoutrecette.component.html',
  styleUrls: ['./form-ajoutrecette.component.css']
})
export class FormAjoutrecetteComponent {
  mvt: mouvement =new mouvement;
  ajout :any;
  userId: number = 0;
  dateses: any;
  ajoutForm = this.fb.group({
    nature: ['', Validators.required],
    montant: ['', Validators.required],
    user: [''],
    dateses: [''],
    
  });

  constructor(
    private mouvementService: MouvementService,
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private storageService: StorageService,
    private depenseService: DepenseService,
  ) {}

  ngOnInit(): void {
    let uss = this.storageService.currentUser;
    let ses = this.storageService.currentSession;

    this.userId = uss.id;
    this.dateses = ses.dateses;
  }



  AjouterAjout() {
      
  

    this.ajoutForm.patchValue({
      user:  this.userId.toString(),
      dateses: this.dateses
                });

   this.ajout=this.ajoutForm.value;
 return this.depenseService.CreateDepense(this.ajout).subscribe(
      (data) => {
        this.ajout=data;
        this.AjouterMouvement();
      
        },
      (err) => {
        console.error(err);
      }
    );
  }

  onSubmit() {
    // TODO: Use EventEmitter with form value
    console.warn(this.ajoutForm.value);
  }

  effacer() {
    this.ajoutForm.reset();
    this.ajout=null;
  }


  public AjouterMouvement() {
    this.mvt.nature = "Ajout";
    this.mvt.sens = 'C';
    this.mvt.code_membre=0;
    this.mvt.code_nature=this.ajout.id;
    this.mvt.code_partie=this.ajout.id;
    this.mvt.code_membre = this.userId;
    this.mvt.matricule = this.userId.toString();
  
    this.mvt.montant = Number(this.ajoutForm.value.montant);
    
    
    return this.mouvementService.CreateMouvement(this.mvt).subscribe(
      (data) => {
       
      },
      (err) => {
        console.error(err);
      }
    );
  }
}
