import { Injectable } from '@angular/core';
import { Comment } from '../types';
import { mockComments } from '../data/mock-data';

@Injectable({ providedIn: 'root' })
export class CommentStoreService {
  private storageKey = 'comments';

  private load(): Comment[] {
    const raw = localStorage.getItem(this.storageKey);
    if (raw) {
      return JSON.parse(raw) as Comment[];
    }
    localStorage.setItem(this.storageKey, JSON.stringify(mockComments));
    return [...mockComments];
  }

  private save(comments: Comment[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(comments));
  }

  listByTicket(ticketId: string): Comment[] {
    return this.load()
      .filter((comment) => comment.ticket_id === ticketId)
      .sort((a, b) => a.created_at.localeCompare(b.created_at));
  }

  create(input: Omit<Comment, 'id' | 'created_at'>): Comment {
    const comments = this.load();
    const comment: Comment = {
      ...input,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString()
    };
    comments.push(comment);
    this.save(comments);
    return comment;
  }
}
