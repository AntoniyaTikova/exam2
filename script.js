const revenue = document.querySelector('#revenue');
const orderValue = document.querySelector('#orderValue');
const leadRate = document.querySelector('#leadRate');
const prospectRate = document.querySelector('#prospectRate');
const currencyButton = document.querySelector('#currencyButton');
const currencyMenu = document.querySelector('#currencyMenu');
const currencyName = document.querySelector('#currencyName');
const currencySymbol = document.querySelector('#currencySymbol');

const currencies = {
  USD: { name: 'US Dollar', symbol: '$', rate: 1 },
  EUR: { name: 'Euro', symbol: '€', rate: 0.92 },
  BGN: { name: 'Bulgarian Lev', symbol: 'лв', rate: 1.80 }
};
let currentCurrency = 'USD';

function setCurrency(currency) {
  if (!currencies[currency]) return;

  if (currentCurrency !== currency) {
    [revenue, orderValue].forEach(input => {
      const value = Number(input.value) || 0;
      input.value = Math.round(value * currencies[currentCurrency].rate / currencies[currency].rate * 100) / 100;
    });
  }

  currentCurrency = currency;
  currencyName.textContent = currencies[currency].name;
  currencySymbol.textContent = currencies[currency].symbol;
  document.querySelectorAll('.money-wrap > span').forEach(prefix => {
    prefix.textContent = currencies[currency].symbol;
  });
  document.querySelectorAll('[data-currency]').forEach(option => {
    option.setAttribute('aria-selected', option.dataset.currency === currency ? 'true' : 'false');
  });
  currencyMenu.classList.remove('open');
  currencyButton.setAttribute('aria-expanded', 'false');

  try {
    localStorage.setItem('leadPredictorCurrency', currency);
  } catch (_) {}
  update();
}

currencyButton.addEventListener('click', () => {
  const isOpen = currencyMenu.classList.toggle('open');
  currencyButton.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

document.querySelectorAll('[data-currency]').forEach(option => {
  option.addEventListener('click', () => setCurrency(option.dataset.currency));
});

document.addEventListener('click', event => {
  if (!event.target.closest('.currency-field')) {
    currencyMenu.classList.remove('open');
    currencyButton.setAttribute('aria-expanded', 'false');
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    currencyMenu.classList.remove('open');
    currencyButton.setAttribute('aria-expanded', 'false');
    currencyButton.focus();
  }
});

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
let savedCurrency = 'USD';
try {
  savedCurrency = localStorage.getItem('leadPredictorCurrency') || 'USD';
} catch (_) {}
if (!currencies[savedCurrency]) savedCurrency = 'USD';
setCurrency(savedCurrency);
update();
