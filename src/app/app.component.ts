import { Component } from '@angular/core';
import { AuthServiceService } from './services/auth-service.service';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'interview-login';
  status = 'user status';

  loginData = {
    email: '',
    password: ''
  };

  constructor(private authService: AuthServiceService) {}

  onSubmit() {
    this.authService.login(this.loginData).subscribe({
      next: (res) => {
        console.log(res);
        this.status = "login success";
        alert('Login Successful');
      },
      error: (err) => {
        console.error(err);
        this.status = "login fail";
        alert('Login Failed');
      }
    });
  }
}
