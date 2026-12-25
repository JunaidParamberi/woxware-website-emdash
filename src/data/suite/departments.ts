// What Consult, Build and Grow look like for each category.
// "v" is the height of each bar in the example chart: four before, four after.
const up = [28, 34, 30, 36, 52, 66, 80, 96], down = [96, 90, 94, 86, 62, 46, 34, 26];
export const departments = [
  { label: 'Sales', found: 'Quotations are typed by hand, one by one', first: 'Enquiry to quotation', agent: 'sales agent', does: 'Reads the enquiry and drafts the quotation', check: 'Sales manager, for any discount', kpi: 'Quotations sent each week', v: up },
  { label: 'Marketing', found: 'New leads wait too long for a first reply', first: 'Lead follow-up', agent: 'marketing agent', does: 'Drafts posts and replies to new leads', check: 'Marketing lead, before anything is posted', kpi: 'Leads answered the same day', v: up },
  { label: 'Buying', found: 'Buyers chase prices from one supplier at a time', first: 'Request to purchase order', agent: 'buying agent', does: 'Asks suppliers for prices and compares them', check: 'Buyer, before any order is placed', kpi: 'Days from request to order', v: down },
  { label: 'Projects/Ops', found: 'Site updates get lost in chat groups', first: 'Daily project updates', agent: 'projects agent', does: 'Collects updates and flags delays early', check: 'Project manager, for any date change', kpi: 'Tasks finished on time', v: up }
];
