import { Injectable } from '@angular/core';
import { Ticket, TicketPriority, TicketStatus, UserRole } from '../types';
import { mockTickets } from '../data/mock-data';

export interface TicketFilters {
  status?: TicketStatus;
  priority?: TicketPriority;
  categoryId?: string;
  createdBy?: string;
}

@Injectable({ providedIn: 'root' })
export class TicketStoreService {
  private storageKey = 'tickets';

  private load(): Ticket[] {
    const raw = localStorage.getItem(this.storageKey);
    if (raw) {
      return JSON.parse(raw) as Ticket[];
    }
    localStorage.setItem(this.storageKey, JSON.stringify(mockTickets));
    return [...mockTickets];
  }

  private save(tickets: Ticket[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(tickets));
  }

  getAll(): Ticket[] {
    return this.load();
  }

  getPaginated(filters: TicketFilters, page: number, pageSize: number): { data: Ticket[]; total: number } {
    let data = this.load();
    if (filters.status) {
      data = data.filter((ticket) => ticket.status === filters.status);
    }
    if (filters.priority) {
      data = data.filter((ticket) => ticket.priority === filters.priority);
    }
    if (filters.categoryId) {
      data = data.filter((ticket) => ticket.category_id === filters.categoryId);
    }
    if (filters.createdBy) {
      data = data.filter((ticket) => ticket.created_by === filters.createdBy);
    }
    const total = data.length;
    const start = (page - 1) * pageSize;
    return { data: data.slice(start, start + pageSize), total };
  }

  getById(id: string): Ticket | undefined {
    return this.load().find((ticket) => ticket.id === id);
  }

  create(input: Omit<Ticket, 'id' | 'created_at' | 'updated_at' | 'resolved_at'>): Ticket {
    const tickets = this.load();
    const now = new Date().toISOString();
    const ticket: Ticket = {
      ...input,
      id: crypto.randomUUID(),
      created_at: now,
      updated_at: now,
      resolved_at: null
    };
    tickets.unshift(ticket);
    this.save(tickets);
    return ticket;
  }

  assign(ticketId: string, assignedTo: string | null, actor: { id: string; role: UserRole }): { success: boolean; error?: string } {
    const tickets = this.load();
    const ticket = tickets.find((item) => item.id === ticketId);
    if (!ticket) {
      return { success: false, error: 'Ticket not found.' };
    }
    if (actor.role === 'agent' && assignedTo !== actor.id) {
      return { success: false, error: 'Agents may only assign themselves.' };
    }
    if (actor.role === 'customer') {
      return { success: false, error: 'Customers cannot assign tickets.' };
    }
    ticket.assigned_to = assignedTo;
    ticket.status = ticket.status === 'Open' ? 'In Progress' : ticket.status;
    ticket.updated_at = new Date().toISOString();
    this.save(tickets);
    return { success: true };
  }

  transitionStatus(ticketId: string, nextStatus: TicketStatus, actor: { id: string; role: UserRole }): { success: boolean; error?: string } {
    const tickets = this.load();
    const ticket = tickets.find((item) => item.id === ticketId);
    if (!ticket) {
      return { success: false, error: 'Ticket not found.' };
    }

    const current = ticket.status;
    const allowedTransitions: Record<TicketStatus, TicketStatus[]> = {
      Open: ['In Progress'],
      'In Progress': ['Resolved'],
      Resolved: ['Closed', 'Reopened'],
      Closed: ['Reopened'],
      Reopened: ['In Progress']
    };

    if (!allowedTransitions[current].includes(nextStatus)) {
      return { success: false, error: 'Illegal status transition.' };
    }

    const isOwner = ticket.created_by === actor.id;
    const isAdmin = actor.role === 'admin';
    const isAgent = actor.role === 'agent';

    if (current === 'Open' && nextStatus === 'In Progress' && !(isAgent || isAdmin)) {
      return { success: false, error: 'Only agents or admins may start work.' };
    }

    if (current === 'In Progress' && nextStatus === 'Resolved' && !(isAgent || isAdmin)) {
      return { success: false, error: 'Only agents or admins may resolve tickets.' };
    }

    if ((current === 'Resolved' && nextStatus === 'Closed') || nextStatus === 'Reopened') {
      if (!(isOwner || isAdmin)) {
        return { success: false, error: 'Only the owning customer or admin may close/reopen.' };
      }
    }

    ticket.status = nextStatus;
    ticket.updated_at = new Date().toISOString();
    if (nextStatus === 'Resolved') {
      ticket.resolved_at = ticket.updated_at;
    }
    this.save(tickets);
    return { success: true };
  }
}
