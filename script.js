let expression = '';

function press(num) {
    expression += num;
    document.getElementById('display').value = expression;
}

function calculate() {
    try {
        const result = eval(expression);
        document.getElementById('display').value = result;
        expression = result.toString();
    } catch {
        document.getElementById('display').value = 'ERR';
        expression = '';
    }
}

function clearDisplay() {
    expression = '';
    document.getElementById('display').value = '';
}

