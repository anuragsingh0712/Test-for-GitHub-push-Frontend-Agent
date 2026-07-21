import { Component, ViewEncapsulation, inject } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Location } from '@angular/common';
import { mockEndpoints } from '../../data/mock-data';

@Component({
  selector: 'app-api-endpoint-detail',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './api-endpoint-detail.component.html',
  encapsulation: ViewEncapsulation.None
})
export class ApiEndpointDetailComponent {
  private route = inject(ActivatedRoute);
  private location = inject(Location);

  endpoint = mockEndpoints.find((item) => item.id === this.route.snapshot.paramMap.get('id')) ?? null;

  back(): void {
    this.location.back();
  }
}
