import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-analytics',
  templateUrl: './analytics.component.html',
  styleUrls: ['./analytics.component.css']
})
export class AnalyticsComponent implements OnInit {

  defaultChartType: string = 'line'; 
  lineChartData = [
    { data: [12, 20, 18, 30, 22, 28, 35], label: 'User Signups' }
  ];

  lineChartLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  lineChartOptions = {
    responsive: true
  };

  lineChartColors = [
    {
      backgroundColor: 'rgba(78, 115, 223, 0.3)',
      borderColor: '#4e73df',
      pointBackgroundColor: '#4e73df'
    }
  ];

  lineChartLegend = true;
  lineChartType = 'line';

  //BAR CHART
  barChartOptions = {
    responsive: true
  };

  barChartLabels = ['Electronics', 'Clothing', 'Books', 'Home', 'Sports'];

  barChartType = 'bar';
  barChartLegend = true;

  barChartData = [
    {
      data: [4000, 3200, 1500, 2600, 3000],
      label: 'Revenue',
      backgroundColor: [
        '#4e73df', '#1cc88a', '#36b9cc', '#f6c23e', '#e74a3b'
      ]
    }
  ];

  //PIE CHART
  pieChartLabels = ['Admin', 'User', 'Guest'];
  pieChartData = [5, 25, 10];
  pieChartType = 'pie';
  pieChartColors = [
    {
      backgroundColor: ['#4e73df', '#1cc88a', '#e74a3b']
    }
  ];

  constructor() {}

  ngOnInit(): void {}

}
