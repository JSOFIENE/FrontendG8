import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Compteur } from '../models/compteur';
import { Consomation } from '../models/consomation';

let httpOptions = {
  headers: new HttpHeaders({ "Content-Type": "application/json",
  'Access-Control-Allow-Origin':'*' }),

};
let host = environment.host;

@Injectable({
  providedIn: 'root'
})
export class ConsomationService {

  listDesCons:BehaviorSubject<any> = new BehaviorSubject<any>(null)  
  
  constructor(private httpClient : HttpClient) { }

  public CreateConsomation (cons : Consomation){
    
     return this.httpClient.post(host+"/cons/addCons" , cons,httpOptions )
   
   }

   public FindAllConsomation (){
    
     return this.httpClient.get(host+"/cons/a/" , httpOptions )
   
   }

   public FindConsomationByPartie (id : number){
    
    return this.httpClient.get(host+"/cons/a/" + id , httpOptions )
  
  }

  public FindConsomationByPartieEtat (id : number,etat : string){
    
    return this.httpClient.get(host+"/cons/e/" + id + ',' + etat , httpOptions )
  
  }

  public ArretCons(id : number){
    
    return this.httpClient.put(host+"/cons/arret/" + id , httpOptions )
  
  }
  public MAjTotalCons(id : number,){
    
    return this.httpClient.put(host+"/cons/majtot/" + id , httpOptions )
  
  }

  public AvoirTotCons(id : number,){
    
    return this.httpClient.get(host+"/cons/totcons/" + id , httpOptions )
  
  }

  public MAjEtatCons (id : Number,etat : string){
 
    return this.httpClient.put(host+"/cons/majetat/" + id +","+ etat ,httpOptions );
    }

    public PayementCons (id : number){
 
      return this.httpClient.put(host+"/cons/paycons/" + id ,httpOptions );
      }

      public PayementConsPart (id : number){
 
        return this.httpClient.put(host+"/cons/payconspart/" + id ,httpOptions );
        }  
  
}
