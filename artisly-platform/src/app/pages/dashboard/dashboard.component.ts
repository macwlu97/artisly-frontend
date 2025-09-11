import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {
  stats: any;

  constructor() {}

  ngOnInit(): void {
    // this.blockService.getStats().subscribe(data => {
    //   this.stats = data;
    // });
  }
}
