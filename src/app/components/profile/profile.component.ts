import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Firestore, doc, getDoc, updateDoc } from '@angular/fire/firestore';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="profile" *ngIf="userData()">

      <h2>Profile</h2>

      <p><strong>Name:</strong> {{ userData()?.name }}</p>
      <p><strong>Email:</strong> {{ userData()?.email }}</p>

      <p><strong>Budget Goal:</strong> {{ userData()?.budgetGoal }}</p>

      <button (click)="editing = true">Edit Budget</button>

      <!-- EDIT FORM -->
      <div *ngIf="editing" class="edit-box">
        <input
          type="number"
          [(ngModel)]="newBudget"
          placeholder="Enter new budget"
        />

        <button (click)="saveBudget()">Save</button>
        <button (click)="cancel()">Cancel</button>
      </div>

    </div>
  `,
  styles: [`
    .profile {
      padding: 20px;
    }

    .edit-box {
      margin-top: 10px;
    }

    input {
      margin-right: 10px;
      padding: 5px;
    }
  `]
})
export class ProfileComponent implements OnInit {

  private firestore = inject(Firestore);
  private authService = inject(AuthService);

  userData = signal<any>(null);

  editing = false;
  newBudget: number = 0;

  async ngOnInit() {
    await this.loadUser();
  }

  async loadUser() {
    const user = this.authService.user();
    if (!user) return;

    const docRef = doc(this.firestore, 'users', user.uid);
    const snap = await getDoc(docRef);

    if (snap.exists()) {
      const data = snap.data();
      this.userData.set(data);
      this.newBudget = data['budgetGoal'] || 0;
    }
  }

  async saveBudget() {
    const user = this.authService.user();
    if (!user) return;

    const docRef = doc(this.firestore, 'users', user.uid);

    await updateDoc(docRef, {
      budgetGoal: Number(this.newBudget)
    });

    this.userData.update(u => ({
      ...u,
      budgetGoal: this.newBudget
    }));

    this.editing = false;
  }

  cancel() {
    this.editing = false;
    this.newBudget = this.userData()?.budgetGoal || 0;
  }
}
