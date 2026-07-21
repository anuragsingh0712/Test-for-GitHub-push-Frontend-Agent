import { Injectable } from '@angular/core';
import { User, UserRole } from '../types';
import { mockUsers } from '../data/mock-data';

@Injectable({ providedIn: 'root' })
export class UserStoreService {
  private storageKey = 'users';

  private load(): User[] {
    const raw = localStorage.getItem(this.storageKey);
    if (raw) {
      return JSON.parse(raw) as User[];
    }
    localStorage.setItem(this.storageKey, JSON.stringify(mockUsers));
    return [...mockUsers];
  }

  private save(users: User[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(users));
  }

  getAll(): User[] {
    return this.load();
  }

  getById(id: string): User | undefined {
    return this.load().find((user) => user.id === id);
  }

  getByEmail(email: string): User | undefined {
    return this.load().find((user) => user.email.toLowerCase() === email.toLowerCase());
  }

  create(input: { name: string; email: string; password: string; role: UserRole }): User | null {
    const users = this.load();
    if (users.some((user) => user.email.toLowerCase() === input.email.toLowerCase())) {
      return null;
    }
    const user: User = {
      id: crypto.randomUUID(),
      name: input.name,
      email: input.email,
      password: input.password,
      role: input.role,
      active: true,
      created_at: new Date().toISOString()
    };
    users.unshift(user);
    this.save(users);
    return user;
  }

  addUser(user: User): void {
    const users = this.load();
    if (users.some((existing) => existing.email.toLowerCase() === user.email.toLowerCase())) {
      return;
    }
    users.unshift(user);
    this.save(users);
  }

  deactivate(id: string): boolean {
    const users = this.load();
    const updated = users.map((user) =>
      user.id === id ? { ...user, active: false } : user
    );
    this.save(updated);
    return true;
  }
}
