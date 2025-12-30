import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { mvtcaisse } from '../models/mvtcaisse';

let httpOptions = {
  headers: new HttpHeaders({ "Content-Type": "application/json",
  'Access-Control-Allow-Origin':'*' }),

};
let host = environment.host;

@Injectable({
  providedIn: 'root'
})


export class MvtCaisseService {

  constructor(private httpClient : HttpClient) { }

  public CreateMvtCaisse (mvts : mvtcaisse){
    
    return this.httpClient.post(host+"/mvtc/addMvtC" , mvts,httpOptions )
  
  }

  public FindAllMvtCaisse (){
   
    return this.httpClient.get(host+"/mvtc/a/" , httpOptions )
  
  }

  public FindMvtCaisseByPartie (id : number){
   
   return this.httpClient.get(host+"/mvtc/a/" + id , httpOptions )
 
 }
}
