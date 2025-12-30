import { getLocaleFirstDayOfWeek } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component ,ElementRef} from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { AuthService } from './services/aut.service';

import { AuthentificationService } from './services/authentification.service';
import { StorageService } from './services/storage.service';

const AUTH_API = environment.host;
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})

export class AppComponent {
  title = 'G8';
  greeting :any ;
  
  constructor(private elementRef: ElementRef, 
     public  _router: Router,
    /*  private storageService: StorageService,  */
   /*   private authService: AuthService, */
    
     ) {  

     


     }


     

  ngOnInit() {

     
   var s = document.createElement("script");
    s.type = "text/javascript";
    s.src = "../assets/js/main.js";
    this.elementRef.nativeElement.appendChild(s);
    this._router.navigate(['/pages-login']);

 }

}
function httpOptions(arg0: string, httpOptions: any) {
  throw new Error('Function not implemented.');
}

