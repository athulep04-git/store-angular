import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Header } from "../../header/header";

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  user:any={
    username:"",
    email:"",
    password:""
  }
 

  register(){
    if(this.user.username && this.user.email && this.user.password){
      alert("Register success")
      sessionStorage.setItem('userDetails',JSON.stringify(this.user))
      window.location.href = '/login';
    }
      else{
    alert("please fill the form")
      }
  }
}
