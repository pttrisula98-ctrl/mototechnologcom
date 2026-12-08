// Topic categories used for filters, badges, and sections.
// Articles live in category modules; this file combines them into one list.
// Each guide: { id, title, summary, category, minutes, updated, sections: [{ heading, paragraphs: [] }], faq: [{ q, a }] }

import { FINANCE_GUIDES } from './guides-finance.js';
import { DEBT_GUIDES } from './guides-debt.js';
import { AUTO_GUIDES } from './guides-auto.js';
import { HEALTH_GUIDES } from './guides-health.js';
import { TRAVEL_CLAIMS_GUIDES } from './guides-travel-claims.js';

export const CATEGORIES = ['budgeting', 'saving', 'debt', 'health', 'auto', 'claims'];

export const LESSONS = [
  ...FINANCE_GUIDES,
  ...DEBT_GUIDES,
  ...HEALTH_GUIDES,
  ...AUTO_GUIDES,
  ...TRAVEL_CLAIMS_GUIDES,
];
