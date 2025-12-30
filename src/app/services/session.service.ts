import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { PlayStation } from '../models/PlayStation';
import { sesion } from '../models/sesion';

let httpOptions = {
  headers: new HttpHeaders({ "Content-Type": "application/json",
  'Access-Control-Allow-Origin':'*' }),

};
let host = environment.host;

@Injectable({
  providedIn: 'root'
})

export class SessionService {


  constructor(private httpClient : HttpClient ) { }

  
    public CreateSes (ses : sesion){
     
      return this.httpClient.post(host+"/ses/add" , ses,httpOptions )
    
    }
    public ListeSes(){
   
      return this.httpClient.get( host+"/ses/a",httpOptions)
  }
  
  
  public DeleteSesbyId (id : number){
   
    return this.httpClient.delete(host+"/ses/d/" + id,httpOptions );
    
  
  }
  
  public FermerSes (sesId : number){
    return this.httpClient.put(host+"/ses/c/" +sesId ,httpOptions );
  }


  public FindSesByEtat (etat : string){
   
    return this.httpClient.get(host+"/ses/a/" + etat,httpOptions );
    
  
  }
  
}
