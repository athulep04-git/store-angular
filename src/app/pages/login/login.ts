import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Header } from "../../header/header";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {

  email: string = '';
  password: string = '';
  user: any = {};

  constructor(private router: Router) {}

  login() {
    const storedUser = sessionStorage.getItem('userDetails');

    if (!storedUser) {
      alert('No registered user found');
      return;
    }

    this.user = JSON.parse(storedUser);

    if (this.email === this.user.email) {
      if (this.password === this.user.password) {
        alert('Login successful');
        sessionStorage.setItem('loggedIn', 'true');
        window.location.href = '/all-products';
      } else {
        alert('Password mismatch');
      }
    } else {
      alert('Email not registered');
    }
  }
}
