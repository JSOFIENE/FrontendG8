import { Component, OnInit } from '@angular/core';
import { StorageService } from 'src/app/services/storage.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {


  roles: string[] = [];
  isLoggedIn = false;
  showAdminBoard = false;
  showModeratorBoard = false;
  username?: string;
  userId: number = 0;
  dateses: any;

  constructor(private storageService: StorageService) { }

  ngOnInit(): void {
    let uss = this.storageService.currentUser;
    let ses = this.storageService.currentSession;
    this.roles = uss.groupe;
     

      this.showAdminBoard = this.roles.includes('A');
      
      
      this.showModeratorBoard = this.roles.includes('U');

      this.username = uss.username;
  }

}
