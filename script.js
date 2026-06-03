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
    if (['+', '-', '*', '/'].includes(lastChar) || display.value.slice(-2) === '**') {
        return;
    }
    display.value += operator;
}

// Ao clicar em "log", escreve "log" no display para o usuário completar
// Exemplo de uso: 5log10 = log de 10 na base 5
function appendLog() {
    if (shouldResetDisplay) {
        display.value = 'log';
        shouldResetDisplay = false;
        return;
    }
    // Não permite "log" logo após outro "log" ou sem número antes
    if (display.value.endsWith('log')) return;
    display.value += 'log';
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

function resolveLog(expression) {
    return expression.replace(/(\d+\.?\d*)?log(\d+\.?\d*)/g, (match, base, valor) => {
        const b = base ? parseFloat(base) : 10;
        const v = parseFloat(valor);

        if (b <= 0 || b === 1 || v <= 0) return 'NaN';

        // log_b(v) = ln(v) / ln(b)
        const result = Math.log(v) / Math.log(b);
        // Coloca entre parênteses para não quebrar o eval com operações ao redor
        return `(${result})`;
    });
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
        let expression = display.value;

        // Primeiro resolve todos os logaritmos da expressão
        expression = resolveLog(expression);

        if (expression.includes('NaN')) {
            display.value = 'Erro (Log inválido)';
            shouldResetDisplay = true;
            return;
        }

        let result = eval(expression);

        if (result === Infinity || result === -Infinity) {
            display.value = "Erro (Div/0)";
        } else {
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
    if (display.value.length <= 1 || display.value.includes('Erro')) {
        display.value = '0';
        return;
    }
    // Se termina com "log", apaga as 3 letras de uma vez
    if (display.value.endsWith('log')) {
        display.value = display.value.slice(0, -3);
    } else {
        display.value = display.value.slice(0, -1);
    }
    if (display.value === '' || display.value === '-') {
        display.value = '0';
    }
}