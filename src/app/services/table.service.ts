import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Table } from '../models/table';




let httpOptions = {
  headers: new HttpHeaders({ "Content-Type": "application/json",
  'Access-Control-Allow-Origin':'*' }),

};
let host = environment.host;

@Injectable({
  providedIn: 'root'
})


export class TableService {

  
  constructor(private httpClient : HttpClient ) { }
 
  public CreateTable (table : Table){
   
    return this.httpClient.post(host+"/tab/addTable" , table,httpOptions )
  
  }

  public ListeTable(){
   
    return this.httpClient.get( host+"/tab/a",httpOptions)
}

public DeleteTablebyId (id : Number){
   
  return this.httpClient.delete(host+"/tab/d/" + id,httpOptions );
  

}

public ModifTablebyId (table : Table){
 
  return this.httpClient.put(host+"/tab/m/" + table ,httpOptions );
  }

  public MAjStatTab (id : Number,dispo : Number){
 
    return this.httpClient.put(host+"/tab/maj/" + id +","+ dispo ,httpOptions );
    }

    public FindTabById (id : Number){
   
      return this.httpClient.get(host+"/tab/a/" + id,httpOptions );
      
    
    }
   
}


