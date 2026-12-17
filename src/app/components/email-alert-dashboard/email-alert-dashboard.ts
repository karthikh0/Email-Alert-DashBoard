import { Component, OnInit } from '@angular/core';
import { AlertService } from '../../services/alert-service';
import { AlertModel } from '../../models/alert-model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-email-alert-dashboard',
  standalone: false,
  templateUrl: './email-alert-dashboard.html',
  styleUrl: './email-alert-dashboard.scss',
})
export class EmailAlertDashboard implements OnInit {
  criticalEmailList: any;
  highEmailList: any;
  mediumEmailList: any;
  lowEmailList: any;
  emailAlertList: any = [];
  alerts: AlertModel[] = [];
  showDetails: boolean = false;
  selectedSeverity: string = '';

  alertsData = [
    {
      processingPriority: 4,
      severity: 'Low',
      subject: 'Only 5% RAM available on ICSWEBREP04',
      body: '\r\n\r\nOnly 5% RAM available on ICSWEBREP04\r\n\r\n\r\n',
      date: '2025-12-09 15:51'
    },
    {
      processingPriority: 1,
      severity: 'Critical',
      subject: 'High CPU detected on ICS-SQL01-N1_Local',
      body: '\r\n\r\nOnly 5% RAM available on ICSWEBREP04\r\n\r\n\r\n',
      date: '2025-12-09 15:51'
    },
    {
      processingPriority: 2,
      severity: 'High',
      subject: 'Database Login Failure - Last 10 min (ICSSQLCLUST02)',
      body: '\r\n\r\nOnly 5% RAM available on ICSWEBREP04\r\n\r\n\r\n',
      date: '2025-12-09 15:51'
    },
    {
      processingPriority: 3,
      severity: 'Medium',
      subject: '[PROD] Boomi Process Error - [AtomQueue] SalesOrders_ESG [JDEdwards]',
      body: '\r\n\r\nOnly 5% RAM available on ICSWEBREP04\r\n\r\n\r\n',
      date: '2025-12-09 15:51'
    },
    {
      processingPriority: 3,
      severity: 'Medium',
      subject: '[PROD] Boomi Process Error - [AtomQueue] SalesOrders_ESG [JDEdwards]',
      body: '\r\n\r\nOnly 5% RAM available on ICSWEBREP04\r\n\r\n\r\n',
      date: '2025-12-09 15:51'
    },
  ]

  constructor(private alertService: AlertService, private router: Router) { }

  ngOnInit() {
    console.log('NgONInit');
    this.loadAlerts();
  }

  loadAlerts() {

    this.criticalEmailList = this.alertsData.filter( a => a.processingPriority === 1)
    this.highEmailList = this.alertsData.filter( a => a.processingPriority === 2)
    this.mediumEmailList = this.alertsData.filter( a => a.processingPriority === 3)
    this.lowEmailList = this.alertsData.filter( a => a.processingPriority === 4)
    this.emailAlertList.push(this.criticalEmailList);
    this.emailAlertList.push(this.highEmailList);
    this.emailAlertList.push(this.mediumEmailList);
    this.emailAlertList.push(this.lowEmailList);
    console.log('Email List', this.emailAlertList);
    // this.alertService.getAlerts().subscribe(data => {
    //   console.log('Api Data', data);
    // });
  }



  // getSeverityClass(severity: string) {
  //   switch (severity) {
  //     case 'Critical': return 'critical-tile';
  //     case 'High': return 'high-tile';
  //     case 'Medium': return 'medium-tile';
  //     case 'Low': return 'low-tile';
  //     default: return '';
  //   }
  // }

  goToDetails(severity: string) {
    this.selectedSeverity = severity;
    this.showDetails = true;
  }
}
