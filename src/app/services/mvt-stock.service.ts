import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { mvtstock } from '../models/mvtstock';

let httpOptions = {
  headers: new HttpHeaders({ "Content-Type": "application/json",
  'Access-Control-Allow-Origin':'*' }),

};
let host = environment.host;

@Injectable({
  providedIn: 'root'
})
export class MvtStockService {

 
  constructor(private httpClient : HttpClient) { }

  public CreateMvtStock (mvts : mvtstock){
    
     return this.httpClient.post(host+"/mvts/addMvtS" , mvts,httpOptions )
   
   }

   public FindAllMvtStock (){
    
     return this.httpClient.get(host+"/mvts/a/" , httpOptions )
   
   }

   public FindMvtStockByPartie (id : number){
    
    return this.httpClient.get(host+"/mvts/a/" + id , httpOptions )
  
  }

  


}
