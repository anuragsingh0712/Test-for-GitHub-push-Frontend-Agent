import { Component, ViewEncapsulation, computed, inject, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { DatePipe } from '@angular/common';
import { TicketStoreService } from '../../services/ticket-store.service';
import { CategoryStoreService } from '../../services/category-store.service';
import { AuthService } from '../../services/auth.service';
import { TicketStatus, TicketPriority } from '../../types';

@Component({
  selector: 'app-tickets',
  standalone: true,
  imports: [RouterModule, DatePipe],
  templateUrl: './tickets.component.html',
  encapsulation: ViewEncapsulation.None
})
export class TicketsComponent {
  router = inject(Router);
  private ticketStore = inject(TicketStoreService);
  private categoryStore = inject(CategoryStoreService);
  auth = inject(AuthService);

  page = signal(1);
  pageSize = 6;
  statusFilter = signal<TicketStatus | ''>('');
  priorityFilter = signal<TicketPriority | ''>('');
  categoryFilter = signal('');

  categories = signal(this.categoryStore.getAll());

  ticketResult = computed(() => {
    const currentUser = this.auth.currentUser();
    const filters = {
      status: this.statusFilter() || undefined,
      priority: this.priorityFilter() || undefined,
      categoryId: this.categoryFilter() || undefined,
      createdBy: currentUser?.role === 'customer' ? currentUser.id : undefined
    };
    return this.ticketStore.getPaginated(filters, this.page(), this.pageSize);
  });

  totalPages = computed(() => Math.max(1, Math.ceil(this.ticketResult().total / this.pageSize)));

  goToDetail(ticketId: string): void {
    this.router.navigate(['/tickets', ticketId]);
  }

  nextPage(): void {
    if (this.page() < this.totalPages()) {
      this.page.set(this.page() + 1);
    }
  }

  prevPage(): void {
    if (this.page() > 1) {
      this.page.set(this.page() - 1);
    }
  }

  resetPage(): void {
    this.page.set(1);
  }
}
