import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { nv_Partie } from '../models/nv_partie';

let httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
  }),
};
let host = environment.host;

@Injectable({
  providedIn: 'root',
})
export class PartieService {
  listDesParties: BehaviorSubject<any> = new BehaviorSubject<any>(null);
  constructor(private httpClient: HttpClient) {}

  public CreatePartie(nv_part: nv_Partie) {
    return this.httpClient.post(
      host + '/nvpart/addNV_Part',
      nv_part,
      httpOptions
    );
  }

  

  public ListePartie() {
    return this.httpClient.get(host + '/nvpart/a', httpOptions);
  }

  public FindPartieById(id: Number) {
    return this.httpClient.get(host + '/nvpart/a/' + id, httpOptions);
  }

  public ListePartieEtat(etat: string) {
    return this.httpClient.get(host + '/nvpart/partetat/' + etat, httpOptions);
  }

  public MAjStatPartie(id: Number, test_comp: number) {
   
   
    return this.httpClient.get( host + '/nvpart/maj/' + id + ',' + test_comp,  httpOptions  );
  }

  public MAjEtatPartie(id: Number, etat: string) {
    return this.httpClient.put(
      host + '/nvpart/majetat/' + id + ',' + etat,
      httpOptions
    );
  }

  /*   public MAjMntCompPartie (id : Number,mnt : Number){
 
    return this.httpClient.put(host+"/nvpart/majmntcomp/" + id  +","+ mnt ,httpOptions );
    }
 */
  public MAjTotCompPartie(id: Number) {
   
    
    return this.httpClient.put(  host + '/nvpart/majtotcomppart/' + id,   httpOptions  );
  }

  public MAjTotConsPartie(id: Number) {
        return this.httpClient.put( host + '/nvpart/majtotconspart/' + id, httpOptions    );
  }

  public AjoutConsPartie(id: Number) {
    return this.httpClient.put(
      host + '/nvpart/ajoutconspart/' + id,
      httpOptions
    );
  }

  public TestCloturerPart(id: Number) {
    return this.httpClient.get(host + '/nvpart/testclo/' + id, httpOptions);
  }
}
