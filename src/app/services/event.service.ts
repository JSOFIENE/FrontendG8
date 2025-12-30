import { Injectable } from '@angular/core';
import { Observable, Observer, Subscriber } from 'rxjs';
import { ToasterEvent } from '../models/toaster-event';


@Injectable()
export class EventService {

  observer: Observer<ToasterEvent>;
  observable = new Observable<ToasterEvent>((observer: Subscriber<ToasterEvent>) => {
    this.observer = observer;
  });

  constructor() {
  }

  displayAlert(alertBody: string, alertType: string) {
    this.observer.next({body: alertBody, type: alertType, show: true});
  }
}