import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AdminAuthService } from '../../services/admin-auth.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './admin-login.html',
  styleUrl: './admin-login.scss'
})
export class AdminLoginComponent {
  username = '';
  password = '';
  errorMessage = '';
  @Output() loginSuccess = new EventEmitter<void>();

  constructor(private adminAuthService: AdminAuthService) {}

  onLogin(): void {
    this.errorMessage = ''; // Clear previous errors
    this.adminAuthService.login(this.username, this.password).subscribe(
      success => {
        if (success) {
          this.loginSuccess.emit();
        } else {
          this.errorMessage = 'Invalid username or password.';
        }
      },
      error => {
        this.errorMessage = 'An error occurred during login.';
        console.error('Login error:', error);
      }
    );
  }
}
