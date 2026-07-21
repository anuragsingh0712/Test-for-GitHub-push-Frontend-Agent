import { Component, ViewEncapsulation, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CategoryStoreService } from '../../services/category-store.service';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './categories.component.html',
  encapsulation: ViewEncapsulation.None
})
export class CategoriesComponent {
  private fb = inject(FormBuilder);
  private categoryStore = inject(CategoryStoreService);

  categories = signal(this.categoryStore.getAll());
  deleteError = signal('');

  createForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]]
  });

  renameForm = this.fb.group({
    id: ['', Validators.required],
    name: ['', [Validators.required, Validators.minLength(3)]]
  });

  onCreate(): void {
    if (this.createForm.invalid) {
      this.createForm.markAllAsTouched();
      return;
    }
    const category = this.categoryStore.create(this.createForm.getRawValue().name ?? '');
    this.categories.set(this.categoryStore.getAll());
    this.createForm.reset();
    this.renameForm.patchValue({ id: category.id });
  }

  onRename(): void {
    if (this.renameForm.invalid) {
      this.renameForm.markAllAsTouched();
      return;
    }
    this.categoryStore.update(
      this.renameForm.getRawValue().id ?? '',
      this.renameForm.getRawValue().name ?? ''
    );
    this.categories.set(this.categoryStore.getAll());
    this.renameForm.reset();
  }

  remove(id: string): void {
    const result = this.categoryStore.delete(id);
    if (!result.success) {
      this.deleteError.set(result.reason ?? 'Unable to delete category.');
      return;
    }
    this.categories.set(this.categoryStore.getAll());
    this.deleteError.set('');
  }
}
