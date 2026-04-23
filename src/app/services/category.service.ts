import { Injectable, signal } from '@angular/core';
import { Category } from '../models/category.model';
import { inject } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  categories$ = signal<Category[]>([
    { name: 'Food', color: 'red', icon: 'restaurant', userId: 'default' },
    { name: 'Rent', color: 'blue', icon: 'home', userId: 'default' },
    { name: 'Travel', color: 'green', icon: 'flight', userId: 'default' }
  ]);
}