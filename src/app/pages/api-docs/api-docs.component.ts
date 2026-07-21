import { Component, ViewEncapsulation, inject, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { mockEndpoints } from '../../data/mock-data';

@Component({
  selector: 'app-api-docs',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './api-docs.component.html',
  encapsulation: ViewEncapsulation.None
})
export class ApiDocsComponent {
  private router = inject(Router);
  endpoints = signal(mockEndpoints);

  openEndpoint(id: string): void {
    this.router.navigate(['/api-docs', id]);
  }
}
