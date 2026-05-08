import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { RegisterInterface } from '../models/register-interface';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  username = '';
  password = '';
  email = '';
  message = '';
  error = '';
  showPassword = false;

  onSubmit(): void {
    this.message = '';
    this.error = '';

    const registerData: RegisterInterface = {
      username: this.username,
      password: this.password,
      email: this.email
    };

    this.authService.register(registerData).subscribe({
      next: (response) => {
        this.message = response.message;
        this.username = '';
        this.password = '';
        this.email = '';
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1500);
      },
      error: (err) => {
        this.error = err.error?.error || 'Error al registrar usuario';
      }
    });
  }
}
