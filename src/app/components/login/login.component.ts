
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  template: `
    <div class="login-container">
      <mat-card>
        <mat-card-header>
          <mat-card-title>Login to ExpenseBudget</mat-card-title>
        </mat-card-header>

        <mat-card-content>
          <form (ngSubmit)="onLogin()">

            <mat-form-field appearance="fill">
              <mat-label>Email</mat-label>
              <input
                matInput
                name="email"
                [(ngModel)]="email"
                type="email"
                required>
            </mat-form-field>

            <mat-form-field appearance="fill">
              <mat-label>Password</mat-label>
              <input
                matInput
                name="password"
                [(ngModel)]="password"
                type="password"
                required>
            </mat-form-field>

            <button mat-raised-button color="primary" type="submit">
              Login
            </button>

          </form>

          <p>
            Don't have an account?
            <a (click)="goToRegister()" style="cursor:pointer;color:#1976d2">
              Register
            </a>
          </p>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .login-container {
      display:flex;
      justify-content:center;
      align-items:center;
      height:100vh;
      background:#f5f5f5;
    }
  `]
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';

  async onLogin() {
    try {
      await this.authService.login(this.email, this.password);
      this.router.navigate(['/dashboard']);
    } catch (e) {
      alert('Login failed: ' + (e as Error).message);
    }
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}