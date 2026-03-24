let chart;

async function getPrediction() {
  const commodity = document.getElementById("commodity").value;

  // Call backend API
  const response = await fetch(`http://127.0.0.1:8000/predict?commodity=${commodity}`);
  const data = await response.json();

  const labels = data.days;
  const prices = data.predicted_prices;

  renderChart(labels, prices);
}

function renderChart(labels, data) {
  const ctx = document.getElementById('priceChart').getContext('2d');

  if (chart) {
    chart.destroy();
  }

  chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Predicted Prices',
        data: data,
        borderColor: 'green',
        fill: false,
        tension: 0.3
      }]
    },
    options: {
      responsive: true
    }
  });
}