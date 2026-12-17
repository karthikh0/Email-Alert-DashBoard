import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-alert-detail',
  standalone: false,
  templateUrl: './alert-detail.html',
  styleUrl: './alert-detail.scss',
})
export class AlertDetail implements OnInit {
  @Input() severity!: string;
  @Input() alerts: any[] = [];
  selectedAlerts: any[] = [];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.selectedAlerts = this.alerts.filter( a => a.severity === this.severity);
    // this.severity = this.route.snapshot.params['severity'];
    console.log('Alert Detail', this.selectedAlerts);
  }

  getSeverityClass(sev: string) {
    return sev.toLowerCase();
  }
}
