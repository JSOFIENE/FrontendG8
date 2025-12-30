import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { Utilisateur } from '../models/Utilisateur';

let httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
  }),
};
let host = environment.host;

@Injectable({
  providedIn: 'root',
})
export class AuthentificationService {
  authenticated = false;
  constructor(private httpClient: HttpClient,public  router: Router,) {}

  authenticate(credentials: { username: string; password: string; }, callback: () => any) {
      
      
    const headers = new HttpHeaders(credentials ? {
        authorization : 'Basic ' + btoa(credentials.username + ':' + credentials.password)
    } : {});

    this.httpClient.get('user', {headers: headers}).subscribe((response: { [x: string]: any; }) => {
        if (response['name']) {
            this.authenticated = true;
        } else {
            this.authenticated = false;
        }
        return callback && callback();
    });

}

  logout() {
    this.httpClient.post('logout',httpOptions).subscribe(() => {
        this.authenticated = false;
        this.router.navigateByUrl('/login');
      });
  }

  public login(email:string,mdp:string) {
    return this.httpClient.get(host + "/util/a/"+ email +","+ mdp ,httpOptions)
  }

  test() {
    return this.httpClient.get(host + '/resource', httpOptions);
  }



  




}