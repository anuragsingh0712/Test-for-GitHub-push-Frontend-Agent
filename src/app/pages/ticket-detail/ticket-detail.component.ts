import { Component, ViewEncapsulation, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Location, DatePipe } from '@angular/common';
import { TicketStoreService } from '../../services/ticket-store.service';
import { CommentStoreService } from '../../services/comment-store.service';
import { AttachmentStoreService } from '../../services/attachment-store.service';
import { CategoryStoreService } from '../../services/category-store.service';
import { UserStoreService } from '../../services/user-store.service';
import { AuthService } from '../../services/auth.service';
import { Ticket, TicketStatus } from '../../types';

@Component({
  selector: 'app-ticket-detail',
  standalone: true,
  imports: [RouterModule, ReactiveFormsModule, DatePipe],
  templateUrl: './ticket-detail.component.html',
  encapsulation: ViewEncapsulation.None
})
export class TicketDetailComponent {
  private route = inject(ActivatedRoute);
  private location = inject(Location);
  private fb = inject(FormBuilder);
  private ticketStore = inject(TicketStoreService);
  private commentStore = inject(CommentStoreService);
  private attachmentStore = inject(AttachmentStoreService);
  private categoryStore = inject(CategoryStoreService);
  private userStore = inject(UserStoreService);
  auth = inject(AuthService);

  ticket = signal<Ticket | null>(null);
  statusError = signal('');
  assignError = signal('');

  categories = signal(this.categoryStore.getAll());
  users = signal(this.userStore.getAll());

  statusForm = this.fb.group({
    status: ['', Validators.required]
  });

  assignForm = this.fb.group({
    assignee: ['', Validators.required]
  });

  commentForm = this.fb.group({
    body: ['', [Validators.required, Validators.minLength(3)]]
  });

  attachmentForm = this.fb.group({
    filename: ['', Validators.required],
    storage_ref: ['', Validators.required]
  });

  comments = signal([] as ReturnType<CommentStoreService['listByTicket']>);
  attachments = signal([] as ReturnType<AttachmentStoreService['listByTicket']>);

  constructor() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.ticket.set(this.ticketStore.getById(id) ?? null);
      this.comments.set(this.commentStore.listByTicket(id));
      this.attachments.set(this.attachmentStore.listByTicket(id));
    }
  }

  get categoryName(): string {
    const ticket = this.ticket();
    if (!ticket) {
      return '';
    }
    return this.categories().find((category) => category.id === ticket.category_id)?.name ?? 'Unknown';
  }

  userName(userId?: string | null): string {
    if (!userId) {
      return 'Unassigned';
    }
    return this.users().find((user) => user.id === userId)?.name ?? 'Unknown';
  }

  onStatusSubmit(): void {
    if (this.statusForm.invalid || !this.ticket()) {
      this.statusForm.markAllAsTouched();
      return;
    }
    const status = this.statusForm.getRawValue().status as TicketStatus;
    const actor = this.auth.currentUser();
    if (!actor) {
      return;
    }
    const result = this.ticketStore.transitionStatus(this.ticket()!.id, status, actor);
    if (!result.success) {
      this.statusError.set(result.error ?? 'Unable to transition.');
      return;
    }
    this.ticket.set(this.ticketStore.getById(this.ticket()!.id) ?? null);
    this.statusError.set('');
  }

  onAssignSubmit(): void {
    if (this.assignForm.invalid || !this.ticket()) {
      this.assignForm.markAllAsTouched();
      return;
    }
    const actor = this.auth.currentUser();
    if (!actor) {
      return;
    }
    const assignee = this.assignForm.getRawValue().assignee ?? '';
    const result = this.ticketStore.assign(this.ticket()!.id, assignee, actor);
    if (!result.success) {
      this.assignError.set(result.error ?? 'Unable to assign.');
      return;
    }
    this.ticket.set(this.ticketStore.getById(this.ticket()!.id) ?? null);
    this.assignError.set('');
  }

  onCommentSubmit(): void {
    if (this.commentForm.invalid || !this.ticket()) {
      this.commentForm.markAllAsTouched();
      return;
    }
    const actor = this.auth.currentUser();
    if (!actor) {
      return;
    }
    this.commentStore.create({
      ticket_id: this.ticket()!.id,
      author_id: actor.id,
      body: this.commentForm.getRawValue().body ?? ''
    });
    this.comments.set(this.commentStore.listByTicket(this.ticket()!.id));
    this.commentForm.reset();
  }

  onAttachmentSubmit(): void {
    if (this.attachmentForm.invalid || !this.ticket()) {
      this.attachmentForm.markAllAsTouched();
      return;
    }
    const actor = this.auth.currentUser();
    if (!actor) {
      return;
    }
    this.attachmentStore.create({
      ticket_id: this.ticket()!.id,
      filename: this.attachmentForm.getRawValue().filename ?? '',
      storage_ref: this.attachmentForm.getRawValue().storage_ref ?? '',
      uploaded_by: actor.id
    });
    this.attachments.set(this.attachmentStore.listByTicket(this.ticket()!.id));
    this.attachmentForm.reset();
  }

  back(): void {
    this.location.back();
  }
}
