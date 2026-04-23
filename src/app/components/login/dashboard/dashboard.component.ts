// File: src/app/components/login/dashboard/dashboard.component.ts
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { TransactionService } from '../../../services/transaction.service';
import { BudgetService } from '../../../services/budget.service';
import { CategoryService } from '../../../services/category.service';

import { BaseChartDirective } from 'ng2-charts';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    BaseChartDirective
  ],
  template: `
    <div class="dashboard">
      <h1>Dashboard</h1>

      <!-- SUMMARY -->
      <div class="summary-grid">

        <mat-card>
          <mat-card-title>Total Income</mat-card-title>
          <mat-card-content>
            <h2 style="color:#4caf50">
              {{ transactionService.totalIncome() | number:'1.2-2' }}
            </h2>
          </mat-card-content>
        </mat-card>

        <mat-card>
          <mat-card-title>Total Expense</mat-card-title>
          <mat-card-content>
            <h2 style="color:#f44336">
              {{ transactionService.totalExpense() | number:'1.2-2' }}
            </h2>
          </mat-card-content>
        </mat-card>

        <mat-card>
          <mat-card-title>Balance</mat-card-title>
          <mat-card-content>
            <h2 [style.color]="transactionService.balance() >= 0 ? '#4caf50' : '#f44336'">
              {{ transactionService.balance() | number:'1.2-2' }}
            </h2>
          </mat-card-content>
        </mat-card>

      </div>

      <!-- MONTHLY SUMMARY (NEW) -->
      <mat-card class="monthly">
        <mat-card-title>Monthly Spending Summary</mat-card-title>

        <div *ngFor="let m of monthlySummary">
          <p>
            <strong>{{ m.month }}</strong> :
            Expense = {{ m.expense }} |
            Income = {{ m.income }} |
            Balance = {{ m.income - m.expense }}
          </p>
        </div>
      </mat-card>

      <!-- CHARTS -->
      <div class="charts">

        <mat-card>
          <mat-card-title>Income vs Expense</mat-card-title>
          <canvas baseChart [data]="barChartData" [type]="'bar'"></canvas>
        </mat-card>

        <mat-card>
          <mat-card-title>Category Spending</mat-card-title>
          <canvas baseChart [data]="pieChartData" [type]="'pie'"></canvas>
        </mat-card>

      </div>
    </div>
  `,
  styles: [`
    .dashboard { padding: 20px; }

    .summary-grid {
      display:grid;
      grid-template-columns:repeat(3,1fr);
      gap:20px;
    }

    .charts {
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:20px;
      margin-top:20px;
    }

    .monthly {
      margin-top: 20px;
      padding: 15px;
    }
  `]
})
export class DashboardComponent implements OnInit {

  transactionService = inject(TransactionService);
  categoryService = inject(CategoryService);
  budgetService = inject(BudgetService);

  monthlySummary: any[] = [];

  barChartData: any = {
    labels: ['Income', 'Expense'],
    datasets: [{
      label: 'Amount',
      data: [0, 0],
      backgroundColor: ['#4caf50', '#f44336']
    }]
  };

  pieChartData: any = {
    labels: [],
    datasets: [{
      data: [],
      backgroundColor: []
    }]
  };

  ngOnInit() {
    this.transactionService.fetchTransactions();

    setTimeout(() => {
      this.updateCharts();
      this.generateMonthlySummary();
    }, 500);
  }

  updateCharts() {

    this.barChartData = {
      labels: ['Income', 'Expense'],
      datasets: [{
        data: [
          this.transactionService.totalIncome(),
          this.transactionService.totalExpense()
        ],
        backgroundColor: ['#4caf50', '#f44336']
      }]
    };

    const map = new Map<string, number>();

    this.transactionService.transactions().forEach(t => {
      if (t.type === 'expense') {
        map.set(t.category, (map.get(t.category) || 0) + t.amount);
      }
    });

    this.pieChartData = {
      labels: [...map.keys()],
      datasets: [{
        data: [...map.values()],
        backgroundColor: [...map.keys()].map(() =>
          '#' + Math.floor(Math.random() * 16777215).toString(16)
        )
      }]
    };
  }

  // 🔥 NEW: MONTHLY SPENDING LOGIC
  generateMonthlySummary() {

    const map = new Map<string, { income: number; expense: number }>();

    this.transactionService.transactions().forEach(t => {

      const month = new Date(t.date).toLocaleString('default', {
        month: 'long',
        year: 'numeric'
      });

      if (!map.has(month)) {
        map.set(month, { income: 0, expense: 0 });
      }

      const entry = map.get(month)!;

      if (t.type === 'income') {
        entry.income += t.amount;
      } else {
        entry.expense += t.amount;
      }
    });

    this.monthlySummary = Array.from(map.entries()).map(([month, data]) => ({
      month,
      income: data.income,
      expense: data.expense
    }));
  }
}