import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { TransactionService } from '../../../services/transaction.service';
import { CategoryService } from '../../../services/category.service';
import { Transaction } from '../../../models/transaction.model';

@Component({
  selector: 'app-transaction-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule, 
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule
  ],
  template: `
  <div class="header">
    <h2>Transactions</h2>

    <button mat-raised-button color="primary" (click)="showAddForm = true">
      + Add Transaction
    </button>
  </div>

  <!-- FORM -->
  <div *ngIf="showAddForm">
    <form (ngSubmit)="saveTransaction()">

      <mat-form-field>
        <mat-label>Amount</mat-label>
        <input matInput type="number" [(ngModel)]="formData.amount" name="amount" required>
      </mat-form-field>

      <mat-form-field>
        <mat-label>Type</mat-label>
        <select matNativeControl [(ngModel)]="formData.type" name="type">
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </mat-form-field>

      <mat-form-field>
        <mat-label>Category</mat-label>
        <select matNativeControl [(ngModel)]="formData.category" name="category">
          <option *ngFor="let c of categories()" [value]="c.name">
            {{ c.name }}
          </option>
        </select>
      </mat-form-field>

      <mat-form-field>
        <mat-label>Date</mat-label>
        <input matInput type="date" [(ngModel)]="formData.date" name="date">
      </mat-form-field>

      <mat-form-field>
        <mat-label>Notes</mat-label>
        <input matInput [(ngModel)]="formData.notes" name="notes">
      </mat-form-field>

      <button mat-raised-button color="primary" type="submit">
        {{ editingId ? 'Update' : 'Add' }}
      </button>

      <button mat-button type="button" (click)="cancelForm()">
        Cancel
      </button>

    </form>
  </div>

  <!-- TABLE -->
  <table mat-table [dataSource]="transactions()">

    <ng-container matColumnDef="date">
      <th mat-header-cell *matHeaderCellDef>Date</th>
      <td mat-cell *matCellDef="let t">{{ t.date | date }}</td>
    </ng-container>

    <ng-container matColumnDef="type">
      <th mat-header-cell *matHeaderCellDef>Type</th>
      <td mat-cell *matCellDef="let t">
        <span [style.color]="t.type === 'income' ? 'green' : 'red'">
          {{ t.type }}
        </span>
      </td>
    </ng-container>

    <ng-container matColumnDef="category">
      <th mat-header-cell *matHeaderCellDef>Category</th>
      <td mat-cell *matCellDef="let t">{{ t.category }}</td>
    </ng-container>

    <ng-container matColumnDef="amount">
      <th mat-header-cell *matHeaderCellDef>Amount</th>
      <td mat-cell *matCellDef="let t">
        {{ t.amount | number:'1.2-2' }}
      </td>
    </ng-container>

    <ng-container matColumnDef="notes">
      <th mat-header-cell *matHeaderCellDef>Notes</th>
      <td mat-cell *matCellDef="let t">{{ t.notes }}</td>
    </ng-container>

    <ng-container matColumnDef="actions">
      <th mat-header-cell *matHeaderCellDef>Actions</th>
      <td mat-cell *matCellDef="let t">
        <button mat-icon-button (click)="editTransaction(t)">
          
        </button>
        <button mat-icon-button (click)="deleteTransaction(t.id!)">
          
        </button>
      </td>
    </ng-container>

    <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
    <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>

  </table>
`
})
export class TransactionListComponent {

  transactionService = inject(TransactionService);
  categoryService = inject(CategoryService);

  transactions = this.transactionService.transactions;
  categories = this.categoryService.categories$;

  displayedColumns = ['date', 'type', 'category', 'amount', 'notes', 'actions'];

  showAddForm = false;
  editingId: string | null = null;

  formData: Partial<Transaction> = {
    type: 'expense',
    date: new Date().toISOString().split('T')[0]
  };

  saveTransaction() {
    if (this.editingId) {
      this.transactionService.updateTransaction(this.editingId, this.formData);
    } else {
      this.transactionService.addTransaction(this.formData as Transaction);
    }

    this.cancelForm();
  }

  editTransaction(t: Transaction) {
    this.formData = { ...t };
    this.editingId = t.id || null;
    this.showAddForm = true;
  }

  deleteTransaction(id: string) {
    if (confirm('Delete this transaction?')) {
      this.transactionService.deleteTransaction(id);
    }
  }

  cancelForm() {
    this.showAddForm = false;
    this.editingId = null;
    this.formData = {
      type: 'expense',
      date: new Date().toISOString().split('T')[0]
    };
  }
}