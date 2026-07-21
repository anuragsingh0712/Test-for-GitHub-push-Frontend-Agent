import { Component, ViewEncapsulation, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { UserStoreService } from '../../services/user-store.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './users.component.html',
  encapsulation: ViewEncapsulation.None
})
export class UsersComponent {
  private fb = inject(FormBuilder);
  private userStore = inject(UserStoreService);

  users = signal(this.userStore.getAll());
  createError = signal('');

  form = this.fb.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    role: ['agent', Validators.required]
  });

  create(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const result = this.userStore.create(this.form.getRawValue() as any);
    if (!result) {
      this.createError.set('Email already exists.');
      return;
    }
    this.users.set(this.userStore.getAll());
    this.form.reset({ role: 'agent' });
    this.createError.set('');
  }

  deactivate(id: string): void {
    this.userStore.deactivate(id);
    this.users.set(this.userStore.getAll());
  }
}
