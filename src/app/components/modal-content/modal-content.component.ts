import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-modal-content',
  templateUrl: './modal-content.component.html',
  styleUrls: ['./modal-content.component.css']
})

export class ModalContentComponent implements OnInit {
  @Input() public user: any;

  @Output() passEntry: EventEmitter<any> = new EventEmitter();

  constructor(public activeModal: NgbActiveModal) { }
  
  ngOnInit(): void {

  }

  passBack() {
    //this.passEntry.emit(this.user);
    this.activeModal.close(this.user);
    }

}
