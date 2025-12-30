import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

const USER_KEY = 'auth-user';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  _user:BehaviorSubject<any>= new BehaviorSubject(null);
  currentUser:any;

  _session:BehaviorSubject<any>= new BehaviorSubject(null);
  currentSession:any;

  constructor() {
    
    
     this._user.subscribe(res=>{
      return this.currentUser = JSON.parse(res)
    })

    this._session.subscribe(res=>{
      
      
      return this.currentSession = res;

    })
  }
  clean(): void {
    localStorage.clear();
  }

  public saveUser(user: any): void {
     
     
    localStorage.setItem(USER_KEY, (user));
  }

  public getUser(): any {
    
    
    const user = localStorage.getItem(USER_KEY);
    
    if (user) {
      return JSON.parse(user);
    }

    return {};
  }

  public isLoggedIn(): boolean {
    
   
    
    const user = localStorage.getItem(USER_KEY);
    //const user = window.sessionStorage.getItem(USER_KEY);
   
    if (user) {
      
      return true;
    }

    return false;
  }
}