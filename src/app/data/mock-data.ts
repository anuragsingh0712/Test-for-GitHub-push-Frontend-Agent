import { ApiEndpoint, Attachment, Comment, Category, Ticket, User } from '../types';

export const demoUsers: User[] = [
  {
    id: 'u1',
    name: 'Admin Rivera',
    email: 'admin@deskflow.dev',
    password: 'password123',
    role: 'admin',
    active: true,
    created_at: '2024-05-10T08:20:00.000Z'
  },
  {
    id: 'u2',
    name: 'Agent Patel',
    email: 'agent@deskflow.dev',
    password: 'password123',
    role: 'agent',
    active: true,
    created_at: '2024-05-11T08:20:00.000Z'
  },
  {
    id: 'u3',
    name: 'Customer Lin',
    email: 'customer@deskflow.dev',
    password: 'password123',
    role: 'customer',
    active: true,
    created_at: '2024-06-01T08:20:00.000Z'
  }
];

export const mockUsers: User[] = [
  ...demoUsers,
  {
    id: 'u4',
    name: 'Agent Kim',
    email: 'kim@deskflow.dev',
    password: 'password123',
    role: 'agent',
    active: true,
    created_at: '2024-06-04T08:20:00.000Z'
  },
  {
    id: 'u5',
    name: 'Customer Omar',
    email: 'omar@deskflow.dev',
    password: 'password123',
    role: 'customer',
    active: true,
    created_at: '2024-06-08T08:20:00.000Z'
  },
  {
    id: 'u6',
    name: 'Customer Vega',
    email: 'vega@deskflow.dev',
    password: 'password123',
    role: 'customer',
    active: true,
    created_at: '2024-06-11T08:20:00.000Z'
  }
];

export const mockCategories: Category[] = [
  { id: 'c1', name: 'Billing' },
  { id: 'c2', name: 'Technical' },
  { id: 'c3', name: 'Onboarding' },
  { id: 'c4', name: 'Security' },
  { id: 'c5', name: 'Integrations' },
  { id: 'c6', name: 'Product Feedback' },
  { id: 'c7', name: 'Account Access' },
  { id: 'c8', name: 'Data Export' },
  { id: 'c9', name: 'Performance' },
  { id: 'c10', name: 'Mobile' }
];

export const mockTickets: Ticket[] = [
  {
    id: 't1',
    title: 'Unable to access invoices',
    description: 'Invoices page loads with a 500 error for the last two months.',
    category_id: 'c1',
    priority: 'high',
    status: 'Open',
    created_by: 'u3',
    assigned_to: null,
    created_at: '2024-06-12T10:30:00.000Z',
    updated_at: '2024-06-12T10:30:00.000Z',
    resolved_at: null
  },
  {
    id: 't2',
    title: 'SSO login fails for Okta',
    description: 'Agents cannot authenticate via Okta SSO since the last update.',
    category_id: 'c4',
    priority: 'urgent',
    status: 'In Progress',
    created_by: 'u5',
    assigned_to: 'u2',
    created_at: '2024-06-11T09:10:00.000Z',
    updated_at: '2024-06-12T12:00:00.000Z',
    resolved_at: null
  },
  {
    id: 't3',
    title: 'Webhook payload mismatch',
    description: 'The payload schema seems to have changed unexpectedly.',
    category_id: 'c5',
    priority: 'medium',
    status: 'Resolved',
    created_by: 'u6',
    assigned_to: 'u4',
    created_at: '2024-06-05T08:15:00.000Z',
    updated_at: '2024-06-08T16:00:00.000Z',
    resolved_at: '2024-06-08T16:00:00.000Z'
  },
  {
    id: 't4',
    title: 'Slow dashboard load times',
    description: 'The admin dashboard takes more than 10 seconds to load.',
    category_id: 'c9',
    priority: 'high',
    status: 'In Progress',
    created_by: 'u3',
    assigned_to: 'u2',
    created_at: '2024-06-09T11:45:00.000Z',
    updated_at: '2024-06-12T09:40:00.000Z',
    resolved_at: null
  },
  {
    id: 't5',
    title: 'Export CSV missing columns',
    description: 'Data export missing ticket priority column.',
    category_id: 'c8',
    priority: 'low',
    status: 'Closed',
    created_by: 'u5',
    assigned_to: 'u4',
    created_at: '2024-05-30T07:20:00.000Z',
    updated_at: '2024-06-02T10:15:00.000Z',
    resolved_at: '2024-06-01T14:00:00.000Z'
  },
  {
    id: 't6',
    title: 'Password reset email delay',
    description: 'Reset emails take 20 minutes to arrive.',
    category_id: 'c7',
    priority: 'medium',
    status: 'Reopened',
    created_by: 'u6',
    assigned_to: 'u2',
    created_at: '2024-06-01T06:10:00.000Z',
    updated_at: '2024-06-10T09:00:00.000Z',
    resolved_at: '2024-06-05T09:00:00.000Z'
  },
  {
    id: 't7',
    title: 'Mobile app crash on launch',
    description: 'Android app crashes immediately on launch for version 3.2.1.',
    category_id: 'c10',
    priority: 'urgent',
    status: 'Open',
    created_by: 'u3',
    assigned_to: null,
    created_at: '2024-06-12T13:30:00.000Z',
    updated_at: '2024-06-12T13:30:00.000Z',
    resolved_at: null
  },
  {
    id: 't8',
    title: 'Billing plan downgraded unexpectedly',
    description: 'Account downgraded without request after payment failure.',
    category_id: 'c1',
    priority: 'high',
    status: 'Resolved',
    created_by: 'u6',
    assigned_to: 'u4',
    created_at: '2024-05-28T12:45:00.000Z',
    updated_at: '2024-06-02T12:00:00.000Z',
    resolved_at: '2024-06-02T12:00:00.000Z'
  },
  {
    id: 't9',
    title: 'API key rotation question',
    description: 'Need guidance on rotating API keys without downtime.',
    category_id: 'c4',
    priority: 'low',
    status: 'Open',
    created_by: 'u5',
    assigned_to: null,
    created_at: '2024-06-10T14:05:00.000Z',
    updated_at: '2024-06-10T14:05:00.000Z',
    resolved_at: null
  },
  {
    id: 't10',
    title: 'Onboarding checklist missing',
    description: 'We cannot find the onboarding checklist in the dashboard.',
    category_id: 'c3',
    priority: 'medium',
    status: 'In Progress',
    created_by: 'u3',
    assigned_to: 'u2',
    created_at: '2024-06-07T10:05:00.000Z',
    updated_at: '2024-06-11T16:30:00.000Z',
    resolved_at: null
  }
];

export const mockComments: Comment[] = [
  {
    id: 'cm1',
    ticket_id: 't2',
    author_id: 'u2',
    body: 'Investigating the Okta metadata mismatch now.',
    created_at: '2024-06-11T11:00:00.000Z'
  },
  {
    id: 'cm2',
    ticket_id: 't2',
    author_id: 'u5',
    body: 'Thanks, this blocks our onboarding today.',
    created_at: '2024-06-11T12:20:00.000Z'
  },
  {
    id: 'cm3',
    ticket_id: 't3',
    author_id: 'u4',
    body: 'Resolved with rollback to schema v2.',
    created_at: '2024-06-08T16:10:00.000Z'
  },
  {
    id: 'cm4',
    ticket_id: 't6',
    author_id: 'u6',
    body: 'We are still seeing intermittent delays.',
    created_at: '2024-06-10T09:05:00.000Z'
  },
  {
    id: 'cm5',
    ticket_id: 't1',
    author_id: 'u3',
    body: 'Issue started after adding a new billing user.',
    created_at: '2024-06-12T10:45:00.000Z'
  }
];

export const mockAttachments: Attachment[] = [
  {
    id: 'a1',
    ticket_id: 't2',
    filename: 'okta-logs.txt',
    storage_ref: 's3://deskflow/tickets/t2/okta-logs.txt',
    uploaded_by: 'u5',
    created_at: '2024-06-11T12:00:00.000Z'
  },
  {
    id: 'a2',
    comment_id: 'cm3',
    filename: 'payload-sample.json',
    storage_ref: 's3://deskflow/comments/cm3/payload.json',
    uploaded_by: 'u4',
    created_at: '2024-06-08T16:15:00.000Z'
  },
  {
    id: 'a3',
    ticket_id: 't7',
    filename: 'crash-report.pdf',
    storage_ref: 's3://deskflow/tickets/t7/crash-report.pdf',
    uploaded_by: 'u3',
    created_at: '2024-06-12T13:45:00.000Z'
  }
];

export const mockEndpoints: ApiEndpoint[] = [
  {
    id: 'e1',
    name: 'Register customer',
    method: 'POST',
    path: '/api/auth/register',
    description: 'Self-serve customer registration and token issuance.',
    auth: 'Public'
  },
  {
    id: 'e2',
    name: 'Login',
    method: 'POST',
    path: '/api/auth/login',
    description: 'Issue access + refresh token for a valid user.',
    auth: 'Public'
  },
  {
    id: 'e3',
    name: 'List tickets',
    method: 'GET',
    path: '/api/tickets',
    description: 'Paginated list with status, priority, and category filters.',
    auth: 'Customer/Agent/Admin'
  },
  {
    id: 'e4',
    name: 'Create ticket',
    method: 'POST',
    path: '/api/tickets',
    description: 'Customers create tickets scoped to their own account.',
    auth: 'Customer'
  },
  {
    id: 'e5',
    name: 'Transition status',
    method: 'POST',
    path: '/api/tickets/:id/transition',
    description: 'Validate status transition graph and caller role.',
    auth: 'Customer/Agent/Admin'
  },
  {
    id: 'e6',
    name: 'Assign ticket',
    method: 'POST',
    path: '/api/tickets/:id/assign',
    description: 'Self-assign for agents or admin assign for any agent.',
    auth: 'Agent/Admin'
  },
  {
    id: 'e7',
    name: 'Create comment',
    method: 'POST',
    path: '/api/tickets/:id/comments',
    description: 'Append a comment to a ticket in chronological order.',
    auth: 'Customer/Agent/Admin'
  },
  {
    id: 'e8',
    name: 'Upload attachment',
    method: 'POST',
    path: '/api/attachments',
    description: 'Upload file tied to ticket or comment references.',
    auth: 'Customer/Agent/Admin'
  }
];
