import { Component, OnInit } from '@angular/core';
import {  FormControl, FormGroup  } from '@angular/forms';

@Component({
  selector: 'app-utilisateur',
  templateUrl: './utilisateur.component.html',
  styleUrls: ['./utilisateur.component.css']
})
export class UtilisateurComponent implements OnInit {
  name = new FormControl('');
  
  

  constructor() { }

  ngOnInit(): void {
  }

  updateName() {
    this.name.setValue('Nancy');
  }

  

}
