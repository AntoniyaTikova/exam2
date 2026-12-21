const revenue = document.querySelector('#revenue');
const orderValue = document.querySelector('#orderValue');
const leadRate = document.querySelector('#leadRate');
const prospectRate = document.querySelector('#prospectRate');

function formatNumber(value) {
  return Number.isFinite(value) ? Math.round(value).toLocaleString('en-US') : '0';
}

function update() {
  const revenueValue = Math.max(0, Number(revenue.value) || 0);
  const orderValueValue = Math.max(1, Number(orderValue.value) || 1);
  const leadResponse = Math.max(1, Number(leadRate.value) || 1);
  const prospectResponse = Math.max(1, Number(prospectRate.value) || 1);

  const customers = revenueValue / orderValueValue;
  const leads = customers * 100 / leadResponse;
  const prospects = leads * 100 / prospectResponse;

  document.querySelector('#customersValue').textContent = formatNumber(customers);
  document.querySelector('#leadsValue').textContent = formatNumber(leads);
  document.querySelector('#prospectsValue').textContent = formatNumber(prospects);

  const leadsPercent = prospects ? leads / prospects * 100 : 0;
  const customersPercent = prospects ? customers / prospects * 100 : 0;
  document.querySelector('#leadsPercent').textContent = `${leadsPercent.toFixed(0)}%`;
  document.querySelector('#customersPercent').textContent = `${customersPercent.toFixed(0)}%`;
  document.querySelector('#leadsFill').style.width = `${Math.min(100, leadsPercent)}%`;
  document.querySelector('#customersFill').style.width = `${Math.min(100, customersPercent)}%`;

  document.querySelector('#leadRateValue').textContent = `${leadResponse.toFixed(2)}%`;
  document.querySelector('#prospectRateValue').textContent = `${prospectResponse.toFixed(2)}%`;
}

[revenue, orderValue, leadRate, prospectRate].forEach(input => input.addEventListener('input', update));
update();
