/* Freelancer Budget — seed data for the demo household.
   All figures are example numbers for Maya & Dan, October 2026.
   One job: hold the household's data. app.js renders and updates it. */

window.FB_DATA = {
  household: { names: 'Maya & Dan', month: 'October 2026', currency: '$' },

  /* Survival baseline: the must-pay floor, $3,400 a month. */
  baseline: [
    { category: 'Rent', planned: 1450, spent: 1450 },
    { category: 'Groceries', planned: 620, spent: 418 },
    { category: 'Utilities', planned: 240, spent: 212 },
    { category: 'Transport', planned: 180, spent: 96 },
    { category: 'Insurance', planned: 310, spent: 310 },
    { category: 'Phone & net', planned: 120, spent: 120 },
    { category: 'Household', planned: 180, spent: 74 },
    { category: 'Health', planned: 300, spent: 85 }
  ],

  /* Invoices for October 2026. */
  invoices: [
    { id: 'INV-1041', client: 'Northwind Studio', project: 'Brand refresh', amount: 1500, due: '2026-10-03', status: 'paid' },
    { id: 'INV-1042', client: 'Harbor Books', project: 'Cover series (3)', amount: 900, due: '2026-10-09', status: 'paid' },
    { id: 'INV-1043', client: 'Fern & Co', project: 'Packaging labels', amount: 650, due: '2026-10-14', status: 'paid' },
    { id: 'INV-1044', client: 'Atlas Fitness', project: 'App illustrations', amount: 850, due: '2026-10-21', status: 'paid' },
    { id: 'INV-1045', client: 'Northwind Studio', project: 'Social templates', amount: 550, due: '2026-10-28', status: 'pending' },
    { id: 'INV-1046', client: 'Juniper Cafe', project: 'Menu redesign', amount: 400, due: '2026-10-31', status: 'pending' }
  ],

  bufferSaved: 7150,   /* dollars parked in the buffer pot */
  taxRate: 30,         /* percent of income set aside for tax */
  taxAlreadyParked: 1170,
  quarterIncome: 3900  /* income received in Q4 so far */
};
