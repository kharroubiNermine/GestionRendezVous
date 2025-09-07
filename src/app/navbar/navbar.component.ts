import { Component, OnInit } from '@angular/core';
import { UserService } from '../services/user.service'; // Import your UserService

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  isAuthenticated: boolean = false;
  userRole: string | null = null;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    // Check authentication status and user role
    this.isAuthenticated = this.userService.isAuthenticated();
    this.userRole = this.userService.getUserRole();
  }

  // Logout the user
  logout(): void {
    this.userService.logout();
    this.isAuthenticated = false;
    this.userRole = null;
    window.location.href = '/home'; // Redirect to home page after logout
  }
}