document.getElementById('calcBtn').addEventListener('click', function() {
    const price = parseFloat(document.getElementById('price').value);
    const liters = parseFloat(document.getElementById('liters').value);
    const total = price * liters;
    document.getElementById('result').innerText = isNaN(total) ? "Please enter valid numbers." : "Total Cost: " + total.toFixed(2) + " DHS";
});