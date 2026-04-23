import { Injectable, inject, signal } from '@angular/core';
import {
  Firestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from '@angular/fire/firestore';
import { Transaction } from '../models/transaction.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private firestore = inject(Firestore);
  private authService = inject(AuthService);

  
  transactions = signal<Transaction[]>([]);

  async fetchTransactions() {
    const ref = collection(this.firestore, 'transactions');
    const snap = await getDocs(ref);

    const data = snap.docs.map(d => ({
      id: d.id,
      ...(d.data() as Transaction)
    }));

    this.transactions.set(data);
  }

  async addTransaction(tx: Transaction) {
    const ref = collection(this.firestore, 'transactions');
    await addDoc(ref, tx);
    await this.fetchTransactions();
  }

  async deleteTransaction(id: string) {
    const ref = doc(this.firestore, `transactions/${id}`);
    await deleteDoc(ref);
    await this.fetchTransactions();
  }

  async updateTransaction(id: string, tx: Partial<Transaction>) {
    const ref = doc(this.firestore, `transactions/${id}`);
    await updateDoc(ref, tx);
    await this.fetchTransactions();
  }

  totalIncome() {
    return this.transactions()
      .filter(t => t.type === 'income')
      .reduce((a, b) => a + b.amount, 0);
  }

  totalExpense() {
    return this.transactions()
      .filter(t => t.type === 'expense')
      .reduce((a, b) => a + b.amount, 0);
  }

  
  balance() {
    return this.totalIncome() - this.totalExpense();
  }
}