import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
email = '';
  password = '';

  // Asegúrate de que este nombre sea idéntico al (ngSubmit)="onLogin()" del HTML
  onLogin() {
    console.log('Datos:', this.email, this.password);
  }
}
