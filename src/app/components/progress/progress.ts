import {afterNextRender, Component} from '@angular/core';
import {activities, Activity} from '../../activities';
import {Chart} from 'chart.js/auto';

@Component({
  imports: [],
  selector: 'app-progress',
  styleUrl: './progress.scss',
  templateUrl: './progress.html',
})
export class Progress {

  activities = activities;

  constructor() {
    afterNextRender(() => {
      this.paceChart = new Chart('paceChart', {
       type: 'line',
        data: {
          labels: [],
          datasets: [{
            label: this.selectedType === 'run' ? 'Running Pace (min/km)' : 'Cycling Speed (km/h)',
            data: [],
            backgroundColor: '#FFF3D6',
            borderColor: '#1A0089'
          }]
        },
        options: {
          responsive: true,
          scales: {
            x: {
              title: {
                display: true,
                text: 'Month'
              }
            },
            y: {
              title: {
                display: true,
                text: this.selectedType === 'run' ? 'Pace (min/km)' : 'Speed (km/h)'
              },
              ticks: {
                callback: val => (this.selectedType === 'run') ? this.averagePace(Number(val)) : Number(val).toFixed(1)
              }
            }
          }
        }
      });
      this.distanceChart = new Chart('distanceChart', {
        type: 'bar',
        data: {
          labels: [],
          datasets: [{
            label: this.selectedType === 'run' ? 'Running Distance (km)' : 'Cycling Distance (km)',
            data: [],
            backgroundColor: '#FE5E32',
            borderRadius: 5,
            borderColor: '#1A0089'
          }]
        },
        options: {
          responsive: true,
          scales: {
            x: {
              title: {
                display: true,
                text: 'Month'
              }
            },
            y: {
              title: {
                display: true,
                text: 'Distance (km)'
              }
            }
          }
        }
      });
      this.displayCharts();
    });
  }

  totalActivities = this.activities.length;

  runningTotalDistance = this.activities
    .filter(activity => activity.type === 'run')
    .reduce((sum, activity) => sum + activity.distance, 0);

  ridingTotalDistance = this.activities
    .filter(activity => activity.type === 'ride')
    .reduce((sum, activity) => sum + activity.distance, 0);

  averagePace(secPerKm: number): string {
    const seconds = Math.round(secPerKm);

    return `${Math.floor(seconds/60)}:${String(seconds % 60).padStart(2, '0')}`;
  }

  averageSpeed(activity: Activity): number {
    return activity.distance / (activity.duration / 3600);
  }

  selectedType: 'run' | 'ride' = 'run';

  toggle(type: 'run' | 'ride') {
    if (this.selectedType === type) return;

    this.selectedType = type;
    this.displayCharts();
  }

  paceChart?: Chart;
  distanceChart?: Chart;

  displayCharts() {
    if (!this.paceChart || !this.distanceChart) return;

    const selectedActivities = this.activities
      .filter(activity => activity.type === this.selectedType)
      .sort((x, y) => x.date.localeCompare(y.date));

    // line chart
    this.paceChart.data.labels = selectedActivities.map(activity => activity.date);

    this.paceChart.data.datasets[0].data = selectedActivities.map(
      activity => activity.type === 'run' ? activity.duration / activity.distance : this.averageSpeed(activity)
    );

    // bar chart
    const months = new Map<string, number>();

    selectedActivities.forEach(activity => {
      const month = activity.date.slice(0, 7);
      months.set(month, (months.get(month) ?? 0) + activity.distance);
    });

    const labels = [...months.keys()].sort();
    this.distanceChart.data.labels = labels
    this.distanceChart.data.datasets[0].data = labels.map(month => months.get(month) ?? 0);

    this.paceChart.update();
    this.distanceChart.update();
  }
}
