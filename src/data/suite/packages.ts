// Packages, prices and subscribe links for the pricing section.
//
// BEFORE LAUNCH: these Stripe links are TEST links. They take no real money.
// Replace all six with the live links from Shabeeb, then check that no address
// on the site contains "test_".

export const loginUrl = 'https://office.woxware.io/my-subscription';

export const subscribeLinks = {
  starter: {
    monthly: 'https://buy.stripe.com/test_4gM14o7vyc295SVeeb7EQ00',
    yearly: 'https://buy.stripe.com/test_aFa4gAg240jr1CFc637EQ01',
  },
  growth: {
    monthly: 'https://buy.stripe.com/test_eVq8wQ3fi8PXftv0nl7EQ02',
    yearly: 'https://buy.stripe.com/test_7sY7sM8zC2rz1CF9XV7EQ03',
  },
  business: {
    monthly: 'https://buy.stripe.com/test_eVq14o9DG9U14OR0nl7EQ04',
    yearly: 'https://buy.stripe.com/test_6oU8wQaHKaY50yB3zx7EQ05',
  },
} as const;

export type PackageId = keyof typeof subscribeLinks;

// All three packages include the same services. They differ only in the size
// of the customer's cloud server. Yearly costs the same as 10 months.
export const packages: {
  id: PackageId;
  name: string;
  tagline: string;
  monthly: number;
  yearly: number;
  server: string;
  cpu: string;
  memory: string;
  storage: string;
}[] = [
  { id: 'starter', name: 'Starter', tagline: 'For small teams getting organised', monthly: 800, yearly: 8000, server: 'Cloud 8', cpu: '4 vCPU', memory: '8 GB', storage: '160 GB SSD' },
  { id: 'growth', name: 'Growth', tagline: 'For growing companies with daily operations', monthly: 1000, yearly: 10000, server: 'Cloud 16', cpu: '8 vCPU', memory: '16 GB', storage: '320 GB SSD' },
  { id: 'business', name: 'Business', tagline: 'For larger teams with heavier workloads', monthly: 1500, yearly: 15000, server: 'Cloud 32', cpu: '16 vCPU', memory: '32 GB', storage: '640 GB SSD' },
];

export const included: { name: string; text: string }[] = [
  { name: 'Accounting', text: 'Quotations, invoices, payments, expenses, financial reports' },
  { name: 'Projects', text: 'Project plans, milestones, timesheets, project costs' },
  { name: 'Task management', text: 'Assigned tasks, due dates, priorities, progress tracking' },
  { name: 'CRM', text: 'Leads, deals, contacts, follow-ups, sales pipeline' },
  { name: 'AI agents', text: 'Lead qualification, lead research, first email drafts, daily reports' },
  { name: 'Customization', text: 'Custom fields, forms, print formats, reports and approval steps' },
];
