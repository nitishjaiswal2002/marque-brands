import { useEffect, useMemo, useRef } from 'react';
import Chart from 'chart.js/auto';
import { getCssToken } from '../utils/helpers.js';

export default function RoiChart({ profile, budget, horizon }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  const series = useMemo(() => {
    const labels = [];
    const marque = [];
    const baseline = [];
    for (let i = 0; i <= horizon / 6; i++) {
      const month = i * 6;
      const progress = month / horizon;
      labels.push(`M${month}`);
      marque.push(Math.round(budget * (0.25 + Math.pow(progress, 1.35) * profile.yieldBase * (horizon / 24) * profile.curve)));
      baseline.push(Math.round(budget * (0.25 + progress * 1.15 * (horizon / 24))));
    }
    return { labels, marque, baseline };
  }, [profile, budget, horizon]);

  useEffect(() => {
    const data1 = getCssToken('--data-1');
    const dataContext = getCssToken('--data-context');
    const gridColor = getCssToken('--outline-variant');
    const tickColor = getCssToken('--on-surface-variant');

    chartRef.current = new Chart(canvasRef.current, {
      type: 'line',
      data: {
        labels: [],
        datasets: [
          { label: 'Marque Brands Architecture', data: [], borderColor: data1, backgroundColor: data1, borderWidth: 3, tension: 0.32, pointRadius: 4, pointHoverRadius: 6 },
          { label: 'Fragmented Vendor Baseline', data: [], borderColor: dataContext, backgroundColor: dataContext, borderWidth: 2, borderDash: [6, 4], tension: 0.25, pointRadius: 3 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', align: 'start', labels: { color: tickColor, usePointStyle: true, boxWidth: 8 } }
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: tickColor } },
          y: { grid: { color: gridColor }, border: { display: false }, ticks: { color: tickColor, callback: (v) => `₹${v}L` } }
        }
      }
    });
    return () => {
      chartRef.current?.destroy();
      chartRef.current = null;
    };
  }, []);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;
    chart.data.labels = series.labels;
    chart.data.datasets[0].data = series.marque;
    chart.data.datasets[1].data = series.baseline;
    chart.update();
  }, [series]);

  return <canvas ref={canvasRef} aria-label="Projected ROI comparison chart" />;
}
