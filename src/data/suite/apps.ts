// The apps and the categories they appear in. Icons are 24 x 24 stroke paths.
const N = ['#1C2F66', '#FFFFFF'], G = ['#1B6B50', '#FFFFFF'], L = ['#ADF15B', '#151823'], V = ['#BBB5FA', '#151823'], O = ['#FB533C', '#151823'];
const A = (name: string, text: string, c: string[], d: string) => ({ name, text, bg: c[0], fg: c[1], d });
export const apps = [
  A('CRM', 'Leads, deals and follow-ups in one pipeline.', N, 'M8 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20c0-4 2.5-6 6-6s6 2 6 6M16 5h6M16 10h6M18 15h4'),
  A('Invoicing', 'Branded quotations, invoices and payments.', G, 'M5 3h14v18l-3.5-2-3.5 2-3.5-2L5 21zM9 8h6M9 12h6'),
  A('Store', 'An online shop linked to stock and orders.', O, 'M5 8h14l1 13H4zM9 10V6a3 3 0 0 1 6 0v4'),
  A('Workflows', 'Requests and approvals that follow your rules.', L, 'M3 4h7v6H3zM14 14h7v6h-7zM6.500 10v7H14'),
  A('AI Agents', 'Hand over routine steps and keep the final say.', V, 'M5 8h14v11H5zM12 8V4M9 13h.01M15 13h.01M2 12v3M22 12v3'),
  A('Projects', 'Plans, tasks and progress for every job.', N, 'M4 5h10M4 12h16M4 19h7M18 3v4M15 17v4'),
  A('People', 'Staff records, leave and timesheets.', G, 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-5 3-7 8-7s8 2 8 7'),
  A('Meet', 'Video calls inside your own system.', O, 'M3 6h12v12H3zM15 11l6-4v10l-6-4'),
  A('Chat', 'Team channels tied to clients and projects.', V, 'M4 4h16v12H10l-6 5zM8 10h8'),
  A('Docs', 'Shared sheets and documents.', N, 'M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h7'),
  A('Mail', 'Business email on your own domain.', G, 'M3 5h18v14H3zM3 6l9 7 9-7'),
  A('Custom apps', 'Missing something? We build it for you.', L, 'M12 5v14M5 12h14')
];
export const categories = ['Sales', 'Marketing', 'Buying', 'Projects/Ops'];
export const appsByCategory: Record<string, string[]> = {
  'Sales': ['CRM', 'Invoicing', 'Store', 'AI Agents', 'Mail', 'Custom apps'],
  'Marketing': ['CRM', 'Store', 'AI Agents', 'Mail', 'Docs', 'Custom apps'],
  'Buying': ['Invoicing', 'Workflows', 'AI Agents', 'Mail', 'Docs', 'Custom apps'],
  'Projects/Ops': ['Workflows', 'AI Agents', 'Projects', 'People', 'Meet', 'Chat', 'Docs', 'Mail', 'Custom apps']
};
export const menuByCategory: Record<string, string[]> = { 'Sales': ['CRM', 'Invoicing', 'Store'], 'Marketing': ['Mail', 'Docs', 'AI Agents'], 'Buying': ['Workflows', 'Custom apps'], 'Projects/Ops': ['Projects', 'People', 'Meet', 'Chat'] };

export const menuGroups = categories.map((name) => ({
  name,
  items: apps.filter((a) => menuByCategory[name].includes(a.name)),
}));
