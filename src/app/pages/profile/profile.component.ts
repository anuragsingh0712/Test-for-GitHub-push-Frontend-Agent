import { Component, ViewEncapsulation, computed, inject, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { DatePipe } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { TicketStoreService } from '../../services/ticket-store.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [RouterModule, DatePipe],
  templateUrl: './profile.component.html',
  encapsulation: ViewEncapsulation.None
})
export class ProfileComponent {
  private auth = inject(AuthService);
  private ticketStore = inject(TicketStoreService);
  private router = inject(Router);

  user = signal(this.auth.currentUser());
  tickets = signal(this.ticketStore.getAll());

  myTickets = computed(() => {
    const current = this.user();
    if (!current) {
      return [];
    }
    return this.tickets().filter((ticket) => ticket.created_by === current.id);
  });

  openTicket(id: string): void {
    this.router.navigate(['/tickets', id]);
  }
}
