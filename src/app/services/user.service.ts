import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

let httpOptions = {
  headers: new HttpHeaders({ "Content-Type": "application/json",
  'Access-Control-Allow-Origin':'*' }),

};
let host = environment.host;
const API_URL = host+'/util/';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient) {}

  getPublicContent(): Observable<any> {
    
    
    return this.http.get(API_URL + 'a', { responseType: 'text' });
    
  }


  public FindAllCompteur (){
    
    return this.http.get(API_URL+"a" , httpOptions )
  
  }

  getUserBoard(): Observable<any> {
    return this.http.get(API_URL + 'user', { responseType: 'text' });
  }
  
  getModeratorBoard(): Observable<any> {
    return this.http.get(API_URL + 'mod', { responseType: 'text' });
  }

  getAdminBoard(): Observable<any> {
    return this.http.get(API_URL + 'admin', { responseType: 'text' });
  }
}