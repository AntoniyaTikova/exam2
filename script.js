const revenue = document.querySelector('#revenue');
const orderValue = document.querySelector('#orderValue');
const leadRate = document.querySelector('#leadRate');
const prospectRate = document.querySelector('#prospectRate');
const languageButton = document.querySelector('#languageButton');
const languageMenu = document.querySelector('#languageMenu');
const languageName = document.querySelector('#languageName');
const languageFlag = document.querySelector('#languageFlag');

const translations = {
  en: {
    language: 'Language', currency: 'Currency', campaignStart: 'Campaign Start', campaignEnd: 'Campaign End',
    totalRevenue: 'Total Revenue', averageOrder: 'Avg. Order Value', prospects: 'Prospects', leads: 'Leads',
    customers: 'Customers', leadRate: 'Lead Response Rate', prospectRate: 'Prospect Response Rate',
    name: 'English', flag: '🇺🇸', people: 'people', month: "Month 4's"
  },
  bg: {
    language: 'Език', currency: 'Валута', campaignStart: 'Начало на кампанията', campaignEnd: 'Край на кампанията',
    totalRevenue: 'Общ приход', averageOrder: 'Средна стойност на поръчка', prospects: 'Потенциални клиенти', leads: 'Възможни клиенти',
    customers: 'Клиенти', leadRate: 'Процент отговор на потенциални клиенти', prospectRate: 'Процент отговор на кандидати',
    name: 'Български', flag: '🇧🇬', people: 'души', month: 'Месец 4'
  }
};

let currentLanguage = 'en';

try {
  const savedLanguage = localStorage.getItem('leadPredictorLanguage');
  if (translations[savedLanguage]) currentLanguage = savedLanguage;
} catch (_) {}

function setLanguage(language) {
  if (!translations[language]) return;
  currentLanguage = language;
  const strings = translations[language];

  document.documentElement.lang = language;
  languageName.textContent = strings.name;
  languageFlag.textContent = strings.flag;
  document.querySelectorAll('[data-i18n]').forEach(element => {
    element.textContent = strings[element.dataset.i18n];
  });
  document.querySelectorAll('[data-i18n-axis]').forEach(element => {
    element.textContent = `${element.dataset.i18nAxis} ${strings.people}`;
  });

  document.querySelector('#chartCallout').innerHTML =
    `${strings.month}<br>${strings.prospects}: 63<br>${strings.leads}: 13<br>${strings.customers}: 5`;
  document.querySelectorAll('[data-language]').forEach(option => {
    option.setAttribute('aria-selected', option.dataset.language === language ? 'true' : 'false');
  });

  try {
    localStorage.setItem('leadPredictorLanguage', language);
  } catch (_) {}
  languageMenu.classList.remove('open');
  languageButton.setAttribute('aria-expanded', 'false');
  update();
}

languageButton.addEventListener('click', () => {
  const isOpen = languageMenu.classList.toggle('open');
  languageButton.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

document.querySelectorAll('[data-language]').forEach(option => {
  option.addEventListener('click', () => setLanguage(option.dataset.language));
});

document.addEventListener('click', event => {
  if (!event.target.closest('.language-field')) {
    languageMenu.classList.remove('open');
    languageButton.setAttribute('aria-expanded', 'false');
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    languageMenu.classList.remove('open');
    languageButton.setAttribute('aria-expanded', 'false');
    languageButton.focus();
  }
});

function formatNumber(value) {
  return Number.isFinite(value) ? Math.round(value).toLocaleString(currentLanguage === 'bg' ? 'bg-BG' : 'en-US') : '0';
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
setLanguage(currentLanguage);
