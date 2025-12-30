import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Membre } from '../models/membre';


let httpOptions = {
  headers: new HttpHeaders({ "Content-Type": "application/json",
  'Access-Control-Allow-Origin':'*' }),

};
let host = environment.host;

@Injectable({
  providedIn: 'root'
})


export class MembreService {

  constructor(private httpClient : HttpClient) { }


  public ListeMembre(){
   
    return this.httpClient.get( host+"/membre/a",httpOptions)
}

public FindMembreById(id : any){
   
  return this.httpClient.get( host+"/membre/i/" + id ,httpOptions)
}

public AddMembre (membre : Membre){
    
    
  return this.httpClient.post(host+"/membre/addMemb/" , membre,httpOptions )

}

public MajMembre (membre : Membre){
    
  return this.httpClient.post(host+"/membre/addMemb/" , membre,httpOptions )

}

public MajSoldeMembre (id : number,sens :string,mnt : number,mntcons : number,ent : boolean,tv_table : boolean){
    
  return this.httpClient.put(host+"/membre/majsolde/" + id  +","+ sens +","+ mnt+","+ mntcons+","+ ent+","+ tv_table,httpOptions )

}

public DeleteMembrebyId (id : number){
 
  return this.httpClient.delete(host+"/membre/d/" + id,httpOptions );
  

}

}
