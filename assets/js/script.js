// Elementos do DOM
const elements = {
    loading: document.getElementById('loading'),
    content: document.getElementById('converter-content'),
    error: document.getElementById('error-message'),
    input: document.getElementById('brl-input'),
    usdResult: document.getElementById('usd-result'),
    usdRate: document.getElementById('usd-rate'),
    eurResult: document.getElementById('eur-result'),
    eurRate: document.getElementById('eur-rate')
};

let rates = {
    USD: 0,
    EUR: 0
};

// Função para formatar moeda
const formatCurrency = (value, currency) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency
    }).format(value);
};

async function fetchRates() {
    try {
        const response = await axios.get('https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL');
        const { USDBRL, EURBRL } = response.data;

        rates.USD = parseFloat(USDBRL.bid); 
        rates.EUR = parseFloat(EURBRL.bid);

        elements.usdRate.textContent = `R$ ${rates.USD.toFixed(2)}`;
        elements.eurRate.textContent = `R$ ${rates.EUR.toFixed(2)}`;

        toggleLoading(false);
        
    } catch (err) {
        console.error("Erro na requisição:", err);
        elements.loading.classList.add('hidden');
        elements.error.classList.remove('hidden');
    }
}

function toggleLoading(isLoading) {
    if (isLoading) {
        elements.loading.classList.remove('hidden');
        elements.content.classList.add('hidden');
    } else {
        elements.loading.classList.add('hidden');
        elements.content.classList.remove('hidden');
        elements.content.classList.add('animate-fade-in-up'); 
    }
}

function updateConversions() {
    const brlValue = parseFloat(elements.input.value);

    if (isNaN(brlValue) || brlValue <= 0) {
        elements.usdResult.textContent = "$ 0.00";
        elements.eurResult.textContent = "€ 0.00";
        return;
    }

    const usdConverted = brlValue / rates.USD;
    const eurConverted = brlValue / rates.EUR;

    elements.usdResult.textContent = formatCurrency(usdConverted, 'USD');
    elements.eurResult.textContent = formatCurrency(eurConverted, 'EUR');
}

document.addEventListener('DOMContentLoaded', () => {
    fetchRates(); 
});

elements.input.addEventListener('input', updateConversions);