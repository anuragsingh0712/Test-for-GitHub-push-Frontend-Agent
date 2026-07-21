import { Component, ViewEncapsulation, computed, inject, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { TicketStoreService } from '../../services/ticket-store.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-assignments',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './assignments.component.html',
  encapsulation: ViewEncapsulation.None
})
export class AssignmentsComponent {
  private router = inject(Router);
  private ticketStore = inject(TicketStoreService);
  private auth = inject(AuthService);

  tickets = signal(this.ticketStore.getAll());

  assignedTickets = computed(() => {
    const current = this.auth.currentUser();
    if (!current) {
      return [];
    }
    if (current.role === 'admin') {
      return this.tickets().filter((ticket) => ticket.assigned_to);
    }
    return this.tickets().filter((ticket) => ticket.assigned_to === current.id);
  });

  openTicket(id: string): void {
    this.router.navigate(['/tickets', id]);
  }
}
