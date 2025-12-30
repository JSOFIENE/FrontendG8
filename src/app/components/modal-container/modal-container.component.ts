import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ModalContentComponent } from '../modal-content/modal-content.component';

@Component({
  selector: 'app-modal-container',
  templateUrl: './modal-container.component.html',
  styleUrls: ['./modal-container.component.css']
})
export class ModalContainerComponent implements OnInit {

  constructor(private modalService: NgbModal) { }

  ngOnInit(): void {
  }

  public user = {
    name: 'Izzat Nadiri',
    age: 26
    }

    openModal() {
      const modalRef = this.modalService.open(ModalContentComponent);
      modalRef.componentInstance.user = this.user;
      
      modalRef.componentInstance.passEntry.subscribe((receivedEntry: any) => {
        
        });

      modalRef.result.then((result) => {
          if (result) {
          
          }
          });

      }

}
