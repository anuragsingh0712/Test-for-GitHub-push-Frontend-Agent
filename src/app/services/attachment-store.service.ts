import { Injectable } from '@angular/core';
import { Attachment } from '../types';
import { mockAttachments } from '../data/mock-data';

@Injectable({ providedIn: 'root' })
export class AttachmentStoreService {
  private storageKey = 'attachments';

  private load(): Attachment[] {
    const raw = localStorage.getItem(this.storageKey);
    if (raw) {
      return JSON.parse(raw) as Attachment[];
    }
    localStorage.setItem(this.storageKey, JSON.stringify(mockAttachments));
    return [...mockAttachments];
  }

  private save(attachments: Attachment[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(attachments));
  }

  listByTicket(ticketId: string): Attachment[] {
    return this.load().filter((attachment) => attachment.ticket_id === ticketId);
  }

  listByComment(commentId: string): Attachment[] {
    return this.load().filter((attachment) => attachment.comment_id === commentId);
  }

  create(input: Omit<Attachment, 'id' | 'created_at'>): Attachment {
    const attachments = this.load();
    const attachment: Attachment = {
      ...input,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString()
    };
    attachments.unshift(attachment);
    this.save(attachments);
    return attachment;
  }
}
