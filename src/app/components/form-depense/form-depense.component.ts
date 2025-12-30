import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { depense } from 'src/app/models/depense';
import { mouvement } from 'src/app/models/mouvement';
import { DepenseService } from 'src/app/services/depense.service';
import { MouvementService } from 'src/app/services/mouvement.service';
import { StorageService } from 'src/app/services/storage.service';

@Component({
  selector: 'app-form-depense',
  templateUrl: './form-depense.component.html',
  styleUrls: ['./form-depense.component.css']
})
export class FormDepenseComponent {
  mvt: mouvement =new mouvement;
  depense :any;
  userId: number = 0;
  dateses: any;
  depenseForm = this.fb.group({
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



  AjouterDepense() {
      
  

    this.depenseForm.patchValue({
      user:  this.userId.toString(),
      dateses: this.dateses
                });

   this.depense=this.depenseForm.value;
 return this.depenseService.CreateDepense(this.depense).subscribe(
      (data) => {
        this.depense=data;
        this.AjouterMouvement();
       
        },
      (err) => {
        console.error(err);
      }
    );
  }

  onSubmit() {
    // TODO: Use EventEmitter with form value
    console.warn(this.depenseForm.value);
  }

  effacer() {
    this.depenseForm.reset();
    this.depense=null;
  }


  public AjouterMouvement() {
    this.mvt.nature = "Dépense";
    this.mvt.sens = 'D';
    this.mvt.code_membre=0;
    this.mvt.code_nature=this.depense.id;
    this.mvt.code_membre = this.userId;
    this.mvt.matricule = this.userId.toString();
  
    this.mvt.montant = Number(this.depenseForm.value.montant);
    
    
    return this.mouvementService.CreateMouvement(this.mvt).subscribe(
      (data) => {
       
      },
      (err) => {
        console.error(err);
      }
    );
  }
}
