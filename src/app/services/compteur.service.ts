import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Compteur } from '../models/compteur';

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
export class CompteurService {
  CreateCPartiePS(compteur: Compteur) {
    throw new Error('Method not implemented.');
  }
  ModifierCompt(compteur: Compteur) {
    throw new Error('Method not implemented.');
  }
  listDescompt: BehaviorSubject<any> = new BehaviorSubject<any>(null);
  nomDescompt: BehaviorSubject<any> = new BehaviorSubject<any>(null);
  constructor(private httpClient: HttpClient) {}

  public CreateCompteur(compt: Compteur) {
    
    
    return this.httpClient.post(host + '/compt/addCompt', compt, httpOptions);
  }

  public FindAllCompteur() {
    return this.httpClient.get(host + '/compt/a/', httpOptions);
  }

  public FindCompteurByPartie(id: number) {
    return this.httpClient.get(host + '/compt/a/' + id, httpOptions);
  }

  public FindComptOuvPartie(id: number) {
    return this.httpClient.get(host + '/compt/o/' + id, httpOptions);
  }

  public ArretComptB(id: number) {
    return this.httpClient.put(host + '/compt/arretb/' + id, httpOptions);
  }

  public ArretComptP(id: number) {
    return this.httpClient.put(host + '/compt/arretp/' + id, httpOptions);
  }
  public MAjTotalCompt(id: number) {
    return this.httpClient.put(host + '/compt/majtot/' + id, httpOptions);
  }

  public MAjCompt(compt: Compteur) {
    return this.httpClient.put(host + '/compt/majcompt/' + compt, httpOptions);
  }
  public AvoirTotComptB(id: number) {
    return this.httpClient.get(host + '/compt/totcompb/' + id, httpOptions);
  }

  public AvoirTotComptP(id: number) {
    return this.httpClient.get(host + '/compt/totcompp/' + id, httpOptions);
  }

  public PayementCompt(id: number) {
    return this.httpClient.put(host + '/compt/paycompt/' + id, httpOptions);
  }

  public PayementComptPart(id: number) {
    return this.httpClient.put(host + '/compt/paycomptpart/' + id, httpOptions);
  }
}
