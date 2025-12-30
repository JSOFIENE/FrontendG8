import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { PlayStation } from '../models/PlayStation';

let httpOptions = {
  headers: new HttpHeaders({ "Content-Type": "application/json",
  'Access-Control-Allow-Origin':'*' }),

};
let host = environment.host;

@Injectable({
  providedIn: 'root'
})

export class PsService {

  constructor(private httpClient : HttpClient ) { }

  
    public CreatePs (ps : PlayStation){
      
      return this.httpClient.post(host+"/ps/addPs" , ps,httpOptions )
    
    }
    public ListePs(){
   
      return this.httpClient.get( host+"/ps/a",httpOptions)
  }
  
  
  public DeletePsbyId (id : number){
   
    return this.httpClient.delete(host+"/ps/d/" + id,httpOptions );
    
  
  }
  
  public ModifPsbyId (ps : PlayStation){
   
    return this.httpClient.put(host+"/ps/m/" + ps ,httpOptions );
    
  
  }


  public FindPsById (id : Number){
   
    return this.httpClient.get(host+"/ps/a/" + id,httpOptions );
    
  
  }
  
}
