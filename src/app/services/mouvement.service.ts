import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { mouvement } from '../models/mouvement';

let httpOptions = {
  headers: new HttpHeaders({ "Content-Type": "application/json",
  'Access-Control-Allow-Origin':'*' }),

};
let host = environment.host;

@Injectable({
  providedIn: 'root'
})
export class MouvementService {
  MoyenneRecharge(idMembre: any) {
    return this.httpClient.get( host+"/mvt/r/"+idMembre,httpOptions)
  }
  ListeMvtMemb(idMembre: number) {
    return this.httpClient.get( host+"/mvt/m/"+idMembre ,httpOptions)
  }
  ListeMvtMembPeriode(idMemb: any, datedeb: any, datefin: any) {
    return this.httpClient.get( host+"/mvt/b/"+idMemb +","+datedeb+","+datefin,httpOptions)
  }
  

  constructor(private httpClient : HttpClient) { }

  public CreateMouvement (mvt : mouvement):Observable<any>{    
    return this.httpClient.post(host+"/mvt/addMvt" , mvt,httpOptions )
  
  }

  public ListeMvt(){
   
    return this.httpClient.get( host+"/mvt/a",httpOptions)
}

public ListeMvtPeriode(datedeb:string,datefin : string){
   
  return this.httpClient.get( host+"/mvt/a/"+datedeb+","+datefin,httpOptions)
}
public TotMvtCSes( ){
   
  return this.httpClient.get( host+"/mvt/totc/",httpOptions)
}
public  TotMvtDSes(){
   
  return this.httpClient.get( host+"/mvt/totd/",httpOptions) 
}


/* public AvoirTotMvtSes(sens: string,ses: Date) {
  return this.httpClient.get(host + '/mvt/a/' + sens+","+ses, httpOptions);
}
 */
}
