import { Component, ViewEncapsulation } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UserRole } from '../../types';

interface NavItem {
  label: string;
  to: string;
  roles: Array<UserRole | '*'>;
  icon: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './sidebar.component.html',
  encapsulation: ViewEncapsulation.None
})
export class SidebarComponent {
  constructor(public auth: AuthService) {}

  navItems: NavItem[] = [
    {
      label: 'Dashboard',
      to: '/dashboard',
      roles: ['*'],
      icon: 'M3 12l9-9 9 9v9a3 3 0 01-3 3h-4a1 1 0 01-1-1v-5H8v5a1 1 0 01-1 1H3a3 3 0 01-3-3z'
    },
    {
      label: 'Tickets',
      to: '/tickets',
      roles: ['*'],
      icon: 'M4 7a2 2 0 012-2h12a2 2 0 012 2v3a2 2 0 010 4v3a2 2 0 01-2 2H6a2 2 0 01-2-2v-3a2 2 0 010-4V7z'
    },
    {
      label: 'Create Ticket',
      to: '/tickets/create',
      roles: ['customer'],
      icon: 'M12 4v16m8-8H4'
    },
    {
      label: 'Assignments',
      to: '/assignments',
      roles: ['agent', 'admin'],
      icon: 'M9 12h6m2 8H7a2 2 0 01-2-2V6a2 2 0 012-2h4l2 2h4a2 2 0 012 2v10a2 2 0 01-2 2z'
    },
    {
      label: 'Categories',
      to: '/categories',
      roles: ['admin'],
      icon: 'M4 6h6v6H4V6zm10 0h6v6h-6V6zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z'
    },
    {
      label: 'Users',
      to: '/users',
      roles: ['admin'],
      icon: 'M16 14a4 4 0 10-8 0v2a4 4 0 008 0v-2zM8 10a4 4 0 118 0 4 4 0 01-8 0z'
    },
    {
      label: 'API Docs',
      to: '/api-docs',
      roles: ['agent', 'admin'],
      icon: 'M12 6v12m6-6H6'
    },
    {
      label: 'My Profile',
      to: '/profile',
      roles: ['customer', 'agent', 'admin'],
      icon: 'M12 12a4 4 0 100-8 4 4 0 000 8zm0 2c-4.418 0-8 2-8 4v2h16v-2c0-2-3.582-4-8-4z'
    }
  ];

  canView(item: NavItem): boolean {
    const role = this.auth.currentRole();
    if (!role) {
      return false;
    }
    if (item.roles.includes('*')) {
      return true;
    }
    return item.roles.includes(role);
  }
}
