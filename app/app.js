/* Freelancer Budget — behaviour.
   One job: routing between the four hash views, rendering the seed data,
   and making every control on the page do what it says. No network, no
   storage: all state lives in memory for this session. */
(function () {
  'use strict';

  var D = window.FB_DATA;
  var BASELINE_TOTAL = D.baseline.reduce(function (s, b) { return s + b.planned; }, 0);
  var ROUTES = ['overview', 'planner', 'invoices', 'tax'];

  function money(n) {
    return '$' + Math.round(n).toLocaleString('en-US');
  }

  function $(id) { return document.getElementById(id); }

  /* ---------- routing ---------- */
  function currentRoute() {
    var hash = (location.hash || '#/overview').replace(/^#\/?/, '');
    return ROUTES.indexOf(hash) === -1 ? 'overview' : hash;
  }

  function showRoute() {
    var route = currentRoute();
    ROUTES.forEach(function (r) {
      var view = $('view-' + r);
      if (view) view.hidden = (r !== route);
    });
    document.querySelectorAll('.mainnav a').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-route') === route);
    });
    window.scrollTo(0, 0);
  }

  /* ---------- overview ---------- */
  function renderSpendBars() {
    var wrap = $('spend-bars');
    wrap.innerHTML = '';
    var max = Math.max.apply(null, D.baseline.map(function (b) { return b.planned; }));
    D.baseline.forEach(function (b) {
      var row = document.createElement('div');
      row.className = 'bar-row';
      var label = document.createElement('span');
      label.textContent = b.category;
      var track = document.createElement('div');
      track.className = 'bar-track';
      var fill = document.createElement('div');
      fill.className = 'bar-fill' + (b.spent > b.planned ? ' over' : '');
      fill.style.width = Math.round((b.spent / max) * 100) + '%';
      track.appendChild(fill);
      var num = document.createElement('span');
      num.className = 'num';
      num.textContent = money(b.spent) + ' / ' + money(b.planned);
      row.appendChild(label);
      row.appendChild(track);
      row.appendChild(num);
      wrap.appendChild(row);
    });
  }

  function renderOverviewInvoices() {
    var list = $('ov-invoices');
    list.innerHTML = '';
    var open = D.invoices.filter(function (i) { return i.status !== 'paid'; });
    if (open.length === 0) {
      var li = document.createElement('li');
      li.textContent = 'No open invoices — every client has paid.';
      list.appendChild(li);
      return;
    }
    open.forEach(function (inv) {
      var li = document.createElement('li');
      var who = document.createElement('span');
      who.textContent = inv.client + ' — ' + inv.project + ' · due ' + inv.due;
      var right = document.createElement('span');
      var amt = document.createElement('span');
      amt.className = 'amt';
      amt.textContent = money(inv.amount);
      right.appendChild(amt);
      right.appendChild(document.createTextNode(' '));
      var pill = document.createElement('span');
      pill.className = 'pill ' + inv.status;
      pill.textContent = inv.status === 'pending' ? 'Pending' : 'Overdue';
      right.appendChild(pill);
      li.appendChild(who);
      li.appendChild(right);
      list.appendChild(li);
    });
  }

  function refreshOverview() {
    var paid = D.invoices.filter(function (i) { return i.status === 'paid'; })
      .reduce(function (s, i) { return s + i.amount; }, 0);
    var invoiced = D.invoices.reduce(function (s, i) { return s + i.amount; }, 0);
    $('ov-income').textContent = money(paid);
    var openCount = D.invoices.filter(function (i) { return i.status !== 'paid'; }).length;
    $('ov-income-note').textContent = openCount + (openCount === 1 ? ' invoice' : ' invoices') + ' still open';
    var months = D.bufferSaved / BASELINE_TOTAL;
    $('ov-buffer').textContent = months.toFixed(1) + ' months';
    $('ov-buffer-months').textContent = months.toFixed(1);
    $('ov-tax').textContent = money(paid * D.taxRate / 100);
    renderSpendBars();
    renderOverviewInvoices();
  }

  /* ---------- planner ---------- */
  function renderBaselineTable() {
    var tbody = document.querySelector('#baseline-table tbody');
    tbody.innerHTML = '';
    D.baseline.forEach(function (b) {
      var tr = document.createElement('tr');
      [b.category, money(b.planned), money(b.spent)].forEach(function (val, i) {
        var cell = document.createElement(i === 0 ? 'td' : 'td');
        if (i > 0) cell.className = 'num';
        cell.textContent = val;
        tr.appendChild(cell);
      });
      tbody.appendChild(tr);
    });
    var total = document.createElement('tr');
    var a = document.createElement('td'); a.textContent = 'Total baseline';
    var b = document.createElement('td'); b.className = 'num'; b.textContent = money(BASELINE_TOTAL);
    var spentTotal = D.baseline.reduce(function (s, x) { return s + x.spent; }, 0);
    var c = document.createElement('td'); c.className = 'num'; c.textContent = money(spentTotal);
    total.appendChild(a); total.appendChild(b); total.appendChild(c);
    tbody.appendChild(total);
  }

  function updatePlanner() {
    var income = Number($('income-input').value);
    $('income-out').textContent = money(income);
    var tax = income * D.taxRate / 100;
    var verdict = $('income-verdict');
    var runway = $('runway');
    var afterTax = income - tax;
    if (income === 0) {
      verdict.className = 'verdict broke';
      verdict.textContent = 'No income this month: the buffer pays the whole $3,400 baseline. Runway drops by a full month.';
      runway.textContent = Math.max(0, (D.bufferSaved - BASELINE_TOTAL) / BASELINE_TOTAL).toFixed(1) + ' months';
    } else if (afterTax < BASELINE_TOTAL) {
      var gap = BASELINE_TOTAL - afterTax;
      verdict.className = 'verdict short';
      verdict.textContent = 'Short month: after ' + money(tax) + ' tax, ' + money(afterTax) +
        ' is left — ' + money(gap) + ' under the baseline. The buffer covers the gap.';
      runway.textContent = Math.max(0, (D.bufferSaved - gap) / BASELINE_TOTAL).toFixed(1) + ' months';
    } else {
      var spare = afterTax - BASELINE_TOTAL;
      verdict.className = 'verdict';
      verdict.textContent = 'Covered: after ' + money(tax) + ' tax and the $3,400 baseline, ' +
        money(spare) + ' is left to top up the buffer.';
      runway.textContent = ((D.bufferSaved + spare) / BASELINE_TOTAL).toFixed(1) + ' months';
    }
  }

  /* ---------- invoices ---------- */
  function sumBy(status) {
    return D.invoices.filter(function (i) { return i.status === status; })
      .reduce(function (s, i) { return s + i.amount; }, 0);
  }

  function renderInvoiceTable() {
    var tbody = document.querySelector('#invoice-table tbody');
    tbody.innerHTML = '';
    D.invoices.forEach(function (inv) {
      var tr = document.createElement('tr');
      var cells = [inv.id, inv.client, inv.project, money(inv.amount), inv.due];
      cells.forEach(function (val, i) {
        var td = document.createElement('td');
        if (i === 3) td.className = 'num';
        td.textContent = val;
        tr.appendChild(td);
      });
      var td = document.createElement('td');
      var pill = document.createElement('span');
      pill.className = 'pill ' + inv.status;
      pill.textContent = inv.status.charAt(0).toUpperCase() + inv.status.slice(1);
      td.appendChild(pill);
      tr.appendChild(td);
      tbody.appendChild(tr);
    });
    var paidCount = D.invoices.filter(function (i) { return i.status === 'paid'; }).length;
    var pendCount = D.invoices.filter(function (i) { return i.status === 'pending'; }).length;
    var overCount = D.invoices.filter(function (i) { return i.status === 'overdue'; }).length;
    $('inv-paid').textContent = money(sumBy('paid'));
    $('inv-paid').parentElement.querySelector('.sub').textContent = paidCount + (paidCount === 1 ? ' invoice' : ' invoices');
    $('inv-pending').textContent = money(sumBy('pending'));
    $('inv-pending').parentElement.querySelector('.sub').textContent = pendCount + (pendCount === 1 ? ' invoice' : ' invoices');
    $('inv-overdue').textContent = money(sumBy('overdue'));
    $('inv-overdue').parentElement.querySelector('.sub').textContent =
      overCount + (overCount === 1 ? ' invoice' : ' invoices') + (overCount === 0 ? ' — all clear' : ' — chase these first');
  }

  function addInvoice(client, project, amount, due) {
    var next = 1047 + D.invoices.length - 6;
    D.invoices.push({
      id: 'INV-' + next, client: client, project: project,
      amount: amount, due: due, status: 'pending'
    });
    renderInvoiceTable();
    refreshOverview();
  }

  /* ---------- tax ---------- */
  function updateTax() {
    var rate = Number($('tax-rate').value);
    D.taxRate = rate;
    $('tax-rate-out').textContent = rate + '%';
    $('tax-rate-echo').textContent = rate + '%';
    $('tax-rate-echo2').textContent = rate + '%';
    var owed = D.quarterIncome * rate / 100;
    $('tax-owed').textContent = money(owed);
    $('tax-left').textContent = money(Math.max(0, owed - D.taxAlreadyParked));
    $('tax-per').firstChild.textContent = money(1200 * rate / 100) + ' ';
    refreshOverview();
    updatePlanner();
  }

  /* ---------- wire up ---------- */
  function init() {
    renderBaselineTable();
    renderInvoiceTable();
    refreshOverview();
    updatePlanner();
    updateTax();
    showRoute();

    window.addEventListener('hashchange', showRoute);
    $('income-input').addEventListener('input', updatePlanner);
    $('tax-rate').addEventListener('input', updateTax);

    $('invoice-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var client = $('f-client').value.trim();
      var project = $('f-project').value.trim();
      var amount = Number($('f-amount').value);
      var due = $('f-due').value;
      if (!client || !project || !(amount > 0) || !due) return;
      addInvoice(client, project, amount, due);
      $('form-note').textContent = 'Added ' + client + ' — ' + project + ' (' + money(amount) +
        ', due ' + due + '). Totals updated above.';
      e.target.reset();
      $('f-due').value = '2026-11-15';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
