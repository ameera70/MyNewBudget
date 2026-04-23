import { Component, inject } from '@angular/core';
import { RouterOutlet, Router, RouterLink } from '@angular/router';
import { AuthService } from './services/auth.service';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, MatButtonModule, RouterLink],
  template: `
<nav class="nav">

  <button *ngIf="!authService.user()" mat-button routerLink="/login">
    Login
  </button>

  <button *ngIf="!authService.user()" mat-button routerLink="/register">
    Register
  </button>

  <button *ngIf="authService.user()" mat-button routerLink="/dashboard">
    Dashboard
  </button>

  <button *ngIf="authService.user()" mat-button routerLink="/transactions">
    Transactions
  </button>

  <button *ngIf="authService.user()" mat-button routerLink="/profile">
    Profile
  </button>

  <button *ngIf="authService.user()" mat-button (click)="logout()">
    Logout
  </button>

</nav>

<router-outlet></router-outlet>
`,
  styles: [`
    .nav {
      display: flex;
      gap: 10px;
      padding: 10px;
      background: #f5f5f5;
    }
  `]
})
export class AppComponent {
  authService = inject(AuthService);
  router = inject(Router);

  logout() {
    this.authService.logout().then(() => {
      this.router.navigate(['/login']);
    });
  }
}