import { animate, style, transition, trigger, AnimationEvent } from '@angular/animations';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ToasterEvent } from 'src/app/models/toaster-event';


@Component({
  selector: 'app-alert',
  templateUrl: './alerte.component.html',
  styleUrls: ['./alerte.component.css'],
  animations: [
    trigger('showAlert', [
      transition(':enter', [
        style({opacity: 0, right: '-350px'}),
        animate('300ms', style({opacity: 1, right: '50px'})),
      ]),
      transition(':leave', [
        animate('300ms', style({opacity: 0, right: '-350px'}))
      ])
    ]),
  ]
})
export class AlertComponent implements OnInit {


  @Input() event: ToasterEvent;
  @Output() eventToDelete = new EventEmitter();

  constructor() {
  }

  ngOnInit(): void {
    setTimeout(() => {
      this.close(this.event);
    }, 4000);
  }

  close(event: ToasterEvent) {
    event.show = false;
  }

  animationDone(event: AnimationEvent) {
    if (event.toState) {
      this.eventToDelete.emit();
    }
  }

}