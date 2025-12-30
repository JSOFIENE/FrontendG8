import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthentificationService } from 'src/app/services/authentification.service';
import { delay } from 'rxjs/operators';
import { Observable, Subscription } from 'rxjs';
import { JwtHelperService } from "@auth0/angular-jwt";
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  credentials = {username: '', password: ''};
  authToken: any;
  user: any;
  tokenSubscription = new Subscription();
  timeout: any;
 

  constructor(private app: AuthentificationService,
     private http: HttpClient, private router: Router,
      private jwtHelper: JwtHelperService  ) {
  }

  login() {
    this.app.authenticate(this.credentials, () => {
        this.router.navigateByUrl('/');
    });
    return false;
  }

/* 
  
  authenticateUser(user: Object): Observable<any> {
    return this.http.post(CONFIG.authLogin, user, {
      headers: new HttpHeaders({
        "Content-Type": "application/json"
      })
    });
  }
  storeUserData(token, user) {
    this.timeout = this.jwtHelper.getTokenExpirationDate(token).valueOf() - new Date().valueOf();
    sessionStorage.setItem("id_token", token);
    sessionStorage.setItem("user", JSON.stringify(user))
    this.authToken = token;
    this.user = user;
    this.emit({ username: this.user.username });
    this.expirationCounter(this.timeout);
  }

  expirationCounter(timeout) {
    this.tokenSubscription.unsubscribe();
    this.tokenSubscription = of(null).pipe(delay(timeout)).subscribe((expired) => {
      console.log('EXPIRED!!');

      this.logout();
      this.router.navigate(["/login"]);
    });
  }
    
    logout() {
    this.tokenSubscription.unsubscribe();
    this.authToken = null;
    this.user = null;
    sessionStorage.clear();
  } */

}
