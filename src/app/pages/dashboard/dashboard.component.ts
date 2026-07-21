import { Component, ViewEncapsulation, computed, inject, signal } from '@angular/core';
import { TicketStoreService } from '../../services/ticket-store.service';
import { CategoryStoreService } from '../../services/category-store.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
  encapsulation: ViewEncapsulation.None
})
export class DashboardComponent {
  private ticketStore = inject(TicketStoreService);
  private categoryStore = inject(CategoryStoreService);
  private auth = inject(AuthService);

  tickets = signal(this.ticketStore.getAll());
  categories = signal(this.categoryStore.getAll());

  totalTickets = computed(() => this.tickets().length);

  statusCounts = computed(() => {
    return this.tickets().reduce(
      (acc, ticket) => {
        acc[ticket.status] = (acc[ticket.status] ?? 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );
  });

  priorityCounts = computed(() => {
    return this.tickets().reduce(
      (acc, ticket) => {
        acc[ticket.priority] = (acc[ticket.priority] ?? 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );
  });

  statusEntries = computed(() => Object.entries(this.statusCounts()));
  priorityEntries = computed(() => Object.entries(this.priorityCounts()));

  categoryCounts = computed(() => {
    return this.categories().map((category) => {
      const count = this.tickets().filter((ticket) => ticket.category_id === category.id).length;
      return { ...category, count };
    });
  });

  avgResolutionHours = computed(() => {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 30);
    const resolved = this.tickets().filter((ticket) => ticket.resolved_at);
    const recent = resolved.filter((ticket) => new Date(ticket.resolved_at ?? '').getTime() >= cutoff.getTime());
    if (recent.length === 0) {
      return 0;
    }
    const totalMs = recent.reduce((sum, ticket) => {
      const created = new Date(ticket.created_at).getTime();
      const resolvedAt = new Date(ticket.resolved_at ?? ticket.updated_at).getTime();
      return sum + (resolvedAt - created);
    }, 0);
    return Math.round((totalMs / recent.length / (1000 * 60 * 60)) * 10) / 10;
  });

  roleLabel(): string {
    return this.auth.currentRole() ?? 'guest';
  }
}
