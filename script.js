const display = document.getElementById('display');
let shouldResetDisplay = false;

function appendNumber(number) {
    if (display.value === '0' || shouldResetDisplay) {
        display.value = number;
        shouldResetDisplay = false;
    } else {
        display.value += number;
    }
}

function appendOperator(operator) {
    if (shouldResetDisplay) shouldResetDisplay = false;
    const lastChar = display.value.slice(-1);
    
    // Evita colocar múltiplos operadores seguidos
    if (['+', '-', '*', '/', '**'].includes(lastChar) || display.value.slice(-2) === '**') {
        return;
    }
    display.value += operator;
}

function clearDisplay() {
    display.value = '0';
}

function calculateRoot() {
    try {
        const currentVal = eval(display.value);
        if (currentVal < 0) {
            display.value = "Erro (Negativo)";
        } else {
            display.value = Math.sqrt(currentVal);
        }
        shouldResetDisplay = true;
    } catch {
        display.value = 'Erro';
    }
}

function calculateLog() {
    try {
        const currentVal = eval(display.value);
        if (currentVal <= 0) {
            display.value = "Erro (Inválido)";
        } else {
            display.value = Math.log10(currentVal);
        }
        shouldResetDisplay = true;
    } catch {
        display.value = 'Erro';
    }
}

function appendPercentage() {
    try {
        if (display.value !== '0') {
            display.value = eval(display.value) / 100;
            shouldResetDisplay = true;
        }
    } catch {
        display.value = 'Erro';
    }
}

function calculate() {
    try {
        let result = eval(display.value);
        if (result === Infinity || result === -Infinity) {
            display.value = "Erro (Div/0)";
        } else {
            // Limita o resultado a 8 casas decimais se for um número quebrado longo
            display.value = Number(result.toFixed(8)).toString();
        }
        shouldResetDisplay = true;
    } catch {
        display.value = 'Erro';
        shouldResetDisplay = true;
    }
}
function deleteLast() {
    if (shouldResetDisplay) return;
    if (display.value.length <= 1 || display.value === 'Erro' || display.value.includes('Erro')) {
        display.value = '0';
        return;
    }
    display.value = display.value.slice(0, -1);
    // Se apagar tudo, volta para 0
    if (display.value === '' || display.value === '-') {
        display.value = '0';
    }
}