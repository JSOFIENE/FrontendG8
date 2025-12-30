import { DatePipe } from '@angular/common';
import { ThisReceiver } from '@angular/compiler';
import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { BehaviorSubject, Observable } from 'rxjs';
import { sesion } from 'src/app/models/sesion';
import { Utilisateur } from 'src/app/models/Utilisateur';
import { AuthService } from 'src/app/services/aut.service';
import { AuthentificationService } from 'src/app/services/authentification.service';
import { SessionService } from 'src/app/services/session.service';
import { StorageService } from 'src/app/services/storage.service';

@Component({
  selector: 'app-pages-login',
  templateUrl: './pages-login.component.html',
  styleUrls: ['./pages-login.component.css'],
  providers: [DatePipe]
})
export class PagesLoginComponent implements OnInit {
  credentials = { username: '', password: '' };

  nom: string = '';
  mdp: string = '';
  matricule: number;
  sesOuvNew: any;
  sesOuv: any;
  session: sesion = new sesion();

  _dateses: BehaviorSubject<any> = new BehaviorSubject(null);

  util: Utilisateur = new Utilisateur();
  public redirectUrl: string = '';

  isLoggedIn = false;
  isLoginFailed = false;
  errorMessage = '';
  roles: string[] = [];
  currentDate: Date = new Date();

  constructor(
    private authSercive: AuthentificationService,
    private authService: AuthService,
    private storageService: StorageService,
    private sesService: SessionService,
    private datepipe :DatePipe
  
  ) {}

  public login() {

    console.log("this.nom",this.nom);
    console.log("this.mdp",this.mdp);
    
    this.authService.login(this.nom, this.mdp).subscribe({
      next: (data) => {
        const existe = data;
        console.log("this.existe",existe);
        if (existe) {
          /* this.sesService.FindSesByEtat('O').subscribe(
            (data) => {
              this.sesOuvNew = data;

              if (!this.sesOuvNew) {
                this.session.ETAT = 'O';
                this.sesService.CreateSes(this.session).subscribe({
                  next: (sess) => {
                    this.sesOuvNew = sess;
                  },
                  error: (err) => {
                    console.error(err);
                  },
                });
              }

              this.storageService._session.next(this.sesOuvNew);
            },
            (err) => {
              console.error(err);
            }
          ); */

          this.storageService._user.next(data);

          this.storageService.saveUser(this.storageService._user.value);

          this.isLoginFailed = false;
          this.isLoggedIn = true;

          this.roles = this.storageService.getUser().groupe;
console.log("this.redirectUrl",this.redirectUrl);

          this.authSercive.router.navigateByUrl(this.redirectUrl);
        }
      },
      error: (err) => {
        this.errorMessage = err.error.message;
        this.isLoginFailed = true;
      },
    }
    );
  }

  logout(): void {
    this.authService.logout().subscribe({
      next: (res) => {
  
        this.storageService.clean();

        window.location.reload();
      },
      error: (err) => {
      
      },
    });
  }

  ngOnInit(): void {
   
    let currentDate = new Date();

    this.sesService.FindSesByEtat('O').subscribe(
      (data: any) => {
        this.sesOuvNew = data;
        this.storageService._session.next(this.sesOuvNew);
            

        if (!this.sesOuvNew) {
          this.session.ETAT = 'O';
          this.sesService.CreateSes(this.session).subscribe({
            next: (sess: any) => {
              this.sesOuvNew = sess;
            },
            error: (err: any) => {
              console.error(err);
            },
          });
        } else if (
          this.sesOuvNew.dateses != this.datepipe.transform(currentDate,"dd-MM-yyyy")
        ) {


          let message = confirm(
            'Voulez vous clôturer la session courrante ? '
          );
          if (message == true) {
            this.sesService.FermerSes(this.sesOuvNew.id).subscribe({
              next: (sess) => {
                this.session.ETAT = 'O';
                             
                this.sesService.CreateSes(this.session).subscribe({
                  next: (sess) => {
                    this.sesOuvNew = sess;
                    
                    this.storageService._session.next(this.sesOuvNew);
                  },
                  error: (err) => {
                    console.error(err);
                  },
                });
              },
              error: (err) => {
                console.error(err);
              },
            });
          }
        }

        
        
      },
      (err: any) => {
        console.error(err);
      }
    );
   
    this.sesOuv=this.sesOuvNew.dateses;
  

    /* ;
          console.log("this.sesOuv.dateses avant",this.sesOuv.dateses);

    this.sesService.FindSesByEtat('O').subscribe(
      (data: any) => {
        this.sesOuvNew = data;
      
        
        if (!this.sesOuvNew) {
          this.session.ETAT = 'O';
          this.sesService.CreateSes(this.session).subscribe({
            next: (sess: any) => {
              this.sesOuvNew = sess;
            },
            error: (err: any) => {
              console.error(err);
            },
          });
        }
        else if(  this.sesOuvNew.dateses != this.sesOuv.dateses){
          console.log("this.sesOuvNew.dateses après",this.sesOuvNew.dateses);
          console.log("this.sesOuv.dateses après",this.sesOuv.dateses);
          
          
          let message = confirm ("Voulez vous clôturer la session courrante ? ");
      if (message==true) {
          
          this.sesService.FermerSes(this.sesOuvNew.id).subscribe({
            next: (sess) => {              
              this.session.ETAT = 'O';
          this.sesService.CreateSes(this.session).subscribe({
            next: (sess) => {
              this.sesOuvNew = sess;
             
            },
            error: (err) => {
              console.error(err);
            },
          });
            },
            error: (err) => {
              console.error(err);
            },
          });
        }

        }

        this.storageService._session.next(this.sesOuvNew);
       
        
        
      },
      (err: any) => {
        console.error(err);
      }
    ); */
      

   
  }

  onSubmit(): void {}

  reloadPage(): void {
    window.location.reload();
  }

  Ouverture (){

    
    this.sesService.FindSesByEtat('O').subscribe(
      (data) => {
        this.sesOuvNew = data;

        if (!this.sesOuvNew) {
          this.session.ETAT = 'O';
          this.sesService.CreateSes(this.session).subscribe({
            next: (sess) => {
              this.sesOuvNew = sess;
            
            },
            error: (err) => {
              console.error(err);
            },
          });
        }

        this.storageService._session.next(this.sesOuvNew);
      },
      (err) => {
        console.error(err);
      }
    );


  }

  
}
