import { addDays } from '../utils/helpers.js';

export const DEMO_USER = { email: 'demo@taskflow.com', password: 'demo123', name: 'Aarav Sharma', role: 'Product Manager' };

export const TEAM = [
  { id: 'u1', name: 'Aarav Sharma', role: 'Product Manager', color: 'bg-indigo-500' },
  { id: 'u2', name: 'Maya Patel', role: 'UI Designer', color: 'bg-pink-500' },
  { id: 'u3', name: 'Liam Chen', role: 'Frontend Developer', color: 'bg-blue-500' },
  { id: 'u4', name: 'Sofia Rossi', role: 'Backend Developer', color: 'bg-emerald-500' },
];

export const PROJECTS = ['Website Redesign', 'Mobile App', 'Marketing Launch', 'API Platform'];

// Helper to build a task; due dates are relative to today so some are always overdue
const mk = (i, title, description, status, priority, assigneeId, project, due, tags) => ({
  id: 't' + i, title, description, status, priority, assigneeId, project, dueDate: addDays(due), tags,
  createdAt: Date.now() - (12 - i) * 3600000,
});

export const SEED_TASKS = [
  mk(1, 'Design landing page hero', 'Create hero section mockups with new brand colors.', 'progress', 'High', 'u2', 'Website Redesign', 2, ['design', 'ui']),
  mk(2, 'Set up CI pipeline', 'Automate tests and deploys using GitHub Actions.', 'todo', 'Medium', 'u4', 'API Platform', 5, ['devops']),
  mk(3, 'Fix login redirect bug', 'Users land on a blank page after signing in on Safari.', 'review', 'High', 'u3', 'Mobile App', -1, ['bug']),
  mk(4, 'Write launch blog post', 'Announce the v2 release with screenshots.', 'todo', 'Low', 'u1', 'Marketing Launch', 7, ['content']),
  mk(5, 'Build notification settings', 'Toggle email and push notifications per project.', 'progress', 'Medium', 'u3', 'Mobile App', 4, ['feature', 'react']),
  mk(6, 'Database indexing review', 'Profile slow queries and add missing indexes.', 'done', 'Medium', 'u4', 'API Platform', -3, ['performance']),
  mk(7, 'User research interviews', 'Interview 5 customers about the onboarding flow.', 'done', 'Low', 'u1', 'Website Redesign', -5, ['research']),
  mk(8, 'Update pricing page', 'Add the new Team plan and annual discount.', 'review', 'Medium', 'u2', 'Marketing Launch', 1, ['design', 'content']),
  mk(9, 'API rate limiting', 'Add per-key rate limits and helpful error responses.', 'todo', 'High', 'u4', 'API Platform', -2, ['backend', 'security']),
  mk(10, 'Accessibility audit', 'Check contrast, keyboard navigation and ARIA labels.', 'progress', 'Low', 'u3', 'Website Redesign', 10, ['a11y']),
];
