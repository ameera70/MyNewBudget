import { Routes } from '@angular/router';

import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/login/register/register.component';
import { DashboardComponent } from './components/login/dashboard/dashboard.component';
import { TransactionListComponent } from './components/login/transaction-list/transaction-list.component';
import { ProfileComponent } from './components/profile/profile.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'transactions', component: TransactionListComponent },
   { path: 'profile', component: ProfileComponent }

  
  ,{ path: '**', redirectTo: 'login' }
];