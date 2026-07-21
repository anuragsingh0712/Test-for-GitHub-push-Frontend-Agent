import { Injectable } from '@angular/core';
import { User, UserRole } from '../types';
import { demoUsers } from '../data/mock-data';
import { UserStoreService } from './user-store.service';

interface AuthToken {
  email: string;
  role: UserRole;
  id: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenKey = 'auth_token';
  private userKey = 'app_users';

  constructor(private userStore: UserStoreService) {}

  getUsers(): User[] {
    const stored = localStorage.getItem(this.userKey);
    const extra = stored ? (JSON.parse(stored) as User[]) : [];
    return [...demoUsers, ...extra];
  }

  login(email: string, password: string): boolean {
    const user = this.getUsers().find(
      (entry) => entry.email.toLowerCase() === email.toLowerCase() && entry.password === password
    );
    if (!user) {
      return false;
    }
    const token: AuthToken = { email: user.email, role: user.role, id: user.id };
    localStorage.setItem(this.tokenKey, JSON.stringify(token));
    return true;
  }

  signup(name: string, email: string, password: string): User | null {
    const exists = this.getUsers().some((user) => user.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return null;
    }
    const user: User = {
      id: crypto.randomUUID(),
      name,
      email,
      password,
      role: 'customer',
      active: true,
      created_at: new Date().toISOString()
    };
    const stored = localStorage.getItem(this.userKey);
    const extra = stored ? (JSON.parse(stored) as User[]) : [];
    extra.push(user);
    localStorage.setItem(this.userKey, JSON.stringify(extra));
    this.userStore.addUser(user);
    localStorage.setItem(this.tokenKey, JSON.stringify({ email: user.email, role: user.role, id: user.id }));
    return user;
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  currentUser(): AuthToken | null {
    const token = localStorage.getItem(this.tokenKey);
    return token ? (JSON.parse(token) as AuthToken) : null;
  }

  currentRole(): UserRole | null {
    return this.currentUser()?.role ?? null;
  }
}
