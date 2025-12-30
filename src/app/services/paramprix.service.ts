import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';


let httpOptions = {
  headers: new HttpHeaders({ "Content-Type": "application/json",
  'Access-Control-Allow-Origin':'*' }),

};
let host = environment.host;

@Injectable({
  providedIn: 'root'
})
export class paramprixService {
  
  

  constructor(private httpClient : HttpClient) { }

  public AvoirPrixById (id : Number){    
    return this.httpClient.get(host+"/paramp/v/" + id,httpOptions );
  
  }

  CreateParam(param: any) {
    return this.httpClient.post(host+"/paramp/addParam" , param,httpOptions )
  }
  DeleteParambyId(id: number) {
    return this.httpClient.delete(host+"/paramp/d/" + id,httpOptions );
  }
  ListeParam() {
    return this.httpClient.get( host+"/paramp/a",httpOptions)
  }

  

}


