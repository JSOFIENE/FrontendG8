import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Produit } from '../models/produit';
import { catchError, Observable } from 'rxjs';



let httpOptions = {
  headers: new HttpHeaders({ "Content-Type": "application/json",
  'Access-Control-Allow-Origin':'*' }),

};
let host = environment.host;

@Injectable({
  providedIn: 'root'
})


export class ProduitService {

  
  constructor(private httpClient : HttpClient ) { }
 
  public CreateProduit (prd : Produit){
   
    return this.httpClient.post(host+"/prd/addProduct" , prd,httpOptions )
  
  }


  

  public ListeProduit(){
   
    return this.httpClient.get( host+"/prd/a",httpOptions)
}


public DeleteProduitbyId (id : number){
 
  return this.httpClient.delete(host+"/prd/d/" + id,httpOptions );
  

}

public ModifProduitbyId (prd : Produit){
 
  return this.httpClient.put(host+"/prd/m/" + prd ,httpOptions );
  
}

public FindProduitById(id : number){
   
  return this.httpClient.get( host+"/prd/i/" + id ,httpOptions)
}

public ModifQteProduitbyId (id : number,qte : number,sens :string){
 
  return this.httpClient.put(host+"/prd/modqte/" + id  +","+ qte +","+ sens,httpOptions );
  
}

}


