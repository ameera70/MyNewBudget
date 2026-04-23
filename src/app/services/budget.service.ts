import { Injectable, signal } from '@angular/core';
import { Budget } from '../models/budget.model';
import { inject } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BudgetService {
  budgets$ = signal<Budget[]>([]);
}