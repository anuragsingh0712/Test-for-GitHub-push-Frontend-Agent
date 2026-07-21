import { Injectable } from '@angular/core';
import { Category } from '../types';
import { mockCategories } from '../data/mock-data';
import { TicketStoreService } from './ticket-store.service';

@Injectable({ providedIn: 'root' })
export class CategoryStoreService {
  private storageKey = 'categories';

  constructor(private ticketStore: TicketStoreService) {}

  private load(): Category[] {
    const raw = localStorage.getItem(this.storageKey);
    if (raw) {
      return JSON.parse(raw) as Category[];
    }
    localStorage.setItem(this.storageKey, JSON.stringify(mockCategories));
    return [...mockCategories];
  }

  private save(categories: Category[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(categories));
  }

  getAll(): Category[] {
    return this.load();
  }

  create(name: string): Category {
    const categories = this.load();
    const category: Category = {
      id: crypto.randomUUID(),
      name
    };
    categories.unshift(category);
    this.save(categories);
    return category;
  }

  update(id: string, name: string): Category | null {
    const categories = this.load();
    let updatedCategory: Category | null = null;
    const updated = categories.map((category) => {
      if (category.id === id) {
        updatedCategory = { ...category, name };
        return updatedCategory;
      }
      return category;
    });
    this.save(updated);
    return updatedCategory;
  }

  delete(id: string): { success: boolean; reason?: string } {
    const ticketsUsing = this.ticketStore.getAll().filter((ticket) => ticket.category_id === id);
    if (ticketsUsing.length > 0) {
      return { success: false, reason: 'Category is in use by active tickets.' };
    }
    const categories = this.load().filter((category) => category.id !== id);
    this.save(categories);
    return { success: true };
  }
}
