import { Component, OnInit, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common'
import { StorageService } from 'src/app/services/storage.service';
import { sesion } from 'src/app/models/sesion';
import { SessionService } from 'src/app/services/session.service';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
const AUTH_API = environment.host;
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  user :any
  dateses:any;
  username?: string;
  sesOuv:any;
  session: sesion = new sesion();
  userId:any;
  constructor(@Inject(DOCUMENT) private document: Document,private storageService: StorageService,
  private sesService: SessionService,
  private  httpClient : HttpClient ) { }

  ngOnInit(): void {

    let ses = this.storageService.currentSession;
    let uss=this.storageService.currentUser;


    this.userId = uss.id;
    this.dateses = ses.dateses;
  }
/* 
this.storageService.clean();


    this.httpClient.get(AUTH_API+"/util/a/").subscribe(
      (data) => {
     
        

    this.sesService.FindSesByEtat('O').subscribe(
      (data: any) => {
        this.sesOuv = data;
      
 

        this.storageService._session.next(this.sesOuv);
        this.dateses=this.sesOuv.dateses;
        
        
      },
      (err: any) => {
        console.error(err);
      }
    ); 
      },
      (err) => console.log("Le bakend n'est pas dispnible")
    );
    
  }
*/





  sidebarToggle()
  {
    //toggle sidebar function
    this.document.body.classList.toggle('toggle-sidebar');
  }
}
