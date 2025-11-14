import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  cards = [
    { title: 'Total Users', value: '1,234' },
    { title: 'Total Products', value: '567' },
    { title: 'Revenue', value: '$12,345' },
    { title: 'New Orders', value: '89' }
  ];

  recentActivities = [
    'User John Doe created',
    'Order #1234 placed',
    'Product ABC updated',
    'User Jane Smith deleted',
    'Order #1233 shipped'
  ];

  constructor() {}

  ngOnInit(): void {}
}
