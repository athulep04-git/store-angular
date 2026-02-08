import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header {

  isLoggedIn: boolean = false;

  constructor(private router: Router) {}

  ngOnInit() {
    this.isLoggedIn = sessionStorage.getItem('loggedIn') === 'true';
  }

  logout() {
    sessionStorage.removeItem('loggedIn');
    sessionStorage.removeItem('userDetails');
    this.isLoggedIn = false;
    this.router.navigate(['/login']);
  }
}
