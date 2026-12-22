function updateCounter(value) {
    document.getElementById('counter').textContent = value;
}

function incrementCounter() {
    let counterElement = document.getElementById('counter');
    let currentValue = parseInt(counterElement.textContent);
    updateCounter(currentValue + 1);
}

function decrementCounter() {
    let counterElement = document.getElementById('counter');
    let currentValue = parseInt(counterElement.textContent);
    updateCounter(currentValue - 1);
}

function resetCounter() {
    updateCounter(0);
}