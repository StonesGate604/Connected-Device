const ctx = document.getElementById('iotChart').getContext('2d');

// 初始化图表
let chart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: [], // 时间轴
        datasets: [{
            label: 'Temperature (°C)',
            borderColor: '#ff3b3b',
            backgroundColor: 'rgba(255, 59, 59, 0.1)',
            data: [],
            borderWidth: 2,
            tension: 0.4, // 让曲线更平滑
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
        const response = await fetch('data.json');
        const data = await response.json();
        const timeLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

        if (chart.data.labels.length > 50) {
            chart.data.labels.shift();
            chart.data.datasets[0].data.shift();
            chart.data.datasets[1].data.shift();
        }

        chart.data.labels.push(timeLabel);
        chart.data.datasets[0].data.push(data.temperature);
        chart.data.datasets[1].data.push(data.humidity);

        chart.update('none'); 
    } catch (error) {
        console.error("Error loading data.json:", error);
    }
}

setInterval(updateChartData, 2000);
updateChartData();