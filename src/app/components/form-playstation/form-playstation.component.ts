import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MembreService } from 'src/app/services/membre.service';
import { PsService } from 'src/app/services/ps.service';

@Component({
  selector: 'app-form-playstation',
  templateUrl: './form-playstation.component.html',
  styleUrls: ['./form-playstation.component.css']
})


export class FormPlaystationComponent implements OnInit {
  psForm :FormGroup
  ps:any;
  
  constructor(private fb: FormBuilder,
    private cdr:ChangeDetectorRef,
    private psService:PsService ) {
      this.psForm = this.fb.group({
        name: ['', Validators.required],
        description: [''],
        
      });
    }
  ngOnInit(): void {
   
  }

  AjouterPS() {
    this.ps = this.psForm.value;
    return this.psService.CreatePs(this.ps).subscribe(
      (data) => {
        this.ps=data;},
      (err) => {
        console.error(err);
      }
    );
  }
  
  onSubmit() {
    console.warn(this.psForm.value);
  }


  effacer() {
    this.psForm.reset();
    this.ps=null;
  }
}
