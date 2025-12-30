import { Component, OnInit } from '@angular/core';
import { FormBuilder, NgForm, NgModel, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Produit } from 'src/app/models/produit';
import { ProduitService } from 'src/app/services/produit.service';

@Component({
  selector: 'app-form-produit',
  templateUrl: './form-produit.component.html',
  styleUrls: ['./form-produit.component.css'],
})
export class FormProduitComponent implements OnInit {
  produitForm = this.fb.group({
    name: ['', Validators.required],
    pu: ['', Validators.required],
    qtestock: [''],
  });
prd:any;
  newProduit: Produit=new Produit() ;

  constructor(
    private produitService: ProduitService,
    private route: ActivatedRoute,
    private fb: FormBuilder
  ) {}

   AjouterProduit() {
    this.prd = this.produitForm.value;
    return this.produitService.CreateProduit(this.prd).subscribe(
      (data) => {
        this.prd=data;
      },
      (err) => {
        console.error(err);
      }
    );
  }

  ngOnInit(): void {
    let id = this.route.snapshot.paramMap.get('id');
  }

  onSubmit() {
    // TODO: Use EventEmitter with form value
    console.warn(this.produitForm.value);
  }

  effacer() {
    this.produitForm.reset();
    this.prd=null;
  
  }
}
