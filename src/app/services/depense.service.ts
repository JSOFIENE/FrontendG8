import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { depense } from '../models/depense';

let httpOptions = {
  headers: new HttpHeaders({ "Content-Type": "application/json",
  'Access-Control-Allow-Origin':'*' }),

};
let host = environment.host;

@Injectable({
  providedIn: 'root'
})
export class DepenseService {

  

  constructor(private httpClient : HttpClient) { }

  public CreateDepense (dep : depense):Observable<any>{    
    return this.httpClient.post(host+"/dep/adddep" , dep,httpOptions )
  
  }
}
