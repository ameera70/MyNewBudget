import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { BudgetService } from '../../../services/budget.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <div class="login-container">
      <mat-card>
        <mat-card-header><mat-card-title>Create Account</mat-card-title></mat-card-header>
        <mat-card-content>
          <form (ngSubmit)="onRegister()">
            <mat-form-field appearance="fill">
              <mat-label>Full Name</mat-label>
              <input matInput name="displayName" [(ngModel)]="displayName" required>
            </mat-form-field>
            <mat-form-field appearance="fill">
              <mat-label>Email</mat-label>
              <input matInput name ="email"[(ngModel)]="email" type="email" required>
            </mat-form-field>
            <mat-form-field appearance="fill">
              <mat-label>Password</mat-label>
              <input matInput name="password" [(ngModel)]="password" type="password" required>
            </mat-form-field>
            <button mat-raised-button color="primary" type="submit" [disabled]="loading">Register</button>
          </form>
          <p>Already have an account? <a (click)="goToLogin()" style="cursor:pointer;color:#1976d2">Login</a></p>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`.login-container { display:flex; justify-content:center; align-items:center; height:100vh; background:#f5f5f5; }`]
})
export class RegisterComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  displayName = '';
  email = '';
  password = '';
  loading = false;

  async onRegister() {
    this.loading = true;
    try {
await this.authService.register(this.email, this.password, this.displayName);  
  this.router.navigate(['/dashboard']);
    } catch (e) {
      alert('Registration failed: ' + (e as Error).message);
    }
    this.loading = false;
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}