const API_URL = "http://34.61.122.32:3000/latest";

const ctx = document.getElementById('iotChart').getContext('2d');

let chart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: [], 
        datasets: [{
            label: 'Temperature (°C)',
            borderColor: '#ff3b3b',
            backgroundColor: 'rgba(255, 59, 59, 0.1)',
            data: [],
            borderWidth: 2,
            tension: 0.4, 
            fill: true
        }, {
            label: 'Humidity (% rH)',
            borderColor: '#3498db',
            backgroundColor: 'rgba(52, 152, 219, 0.1)',
            data: [],
            borderWidth: 2,
            tension: 0.4,
            fill: true
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: { position: 'top' }
        },
        scales: {
            y: { beginAtZero: true }
        }
    }
});


async function updateChartData() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        if (data.length > 0) {
            // 用 API 返回的所有数据点重绘图表
            const labels = data.map(entry => {
                return new Date(entry.timestamp).toLocaleTimeString([], {
                    hour: '2-digit', minute: '2-digit', second: '2-digit'
                });
            });
            const temps = data.map(entry => parseFloat(JSON.parse(entry.message).temperature));
            const hums = data.map(entry => parseFloat(JSON.parse(entry.message).humidity));

            chart.data.labels = labels;
            chart.data.datasets[0].data = temps;
            chart.data.datasets[1].data = hums;
            chart.update('none');
        }
    } catch (error) {
        console.error("Error loading data from API:", error);
    }
}

setInterval(updateChartData, 3000);
updateChartData();
