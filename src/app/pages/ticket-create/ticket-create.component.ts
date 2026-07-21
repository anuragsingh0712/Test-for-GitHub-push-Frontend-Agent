import { Component, ViewEncapsulation, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CategoryStoreService } from '../../services/category-store.service';
import { TicketStoreService } from '../../services/ticket-store.service';
import { AuthService } from '../../services/auth.service';
import { TicketPriority } from '../../types';

@Component({
  selector: 'app-ticket-create',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './ticket-create.component.html',
  encapsulation: ViewEncapsulation.None
})
export class TicketCreateComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private categoryStore = inject(CategoryStoreService);
  private ticketStore = inject(TicketStoreService);
  private auth = inject(AuthService);

  categories = signal(this.categoryStore.getAll());

  form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(4)]],
    description: ['', [Validators.required, Validators.minLength(10)]],
    category_id: ['', Validators.required],
    priority: ['medium', Validators.required]
  });

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const user = this.auth.currentUser();
    if (!user) {
      return;
    }
    const formValue = this.form.getRawValue();
    const ticket = this.ticketStore.create({
      title: formValue.title ?? '',
      description: formValue.description ?? '',
      category_id: formValue.category_id ?? '',
      priority: (formValue.priority ?? 'medium') as TicketPriority,
      status: 'Open',
      created_by: user.id,
      assigned_to: null
    });
    this.router.navigate(['/tickets', ticket.id]);
  }
}
