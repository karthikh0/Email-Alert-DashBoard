import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EmailAlertDashboard } from './components/email-alert-dashboard/email-alert-dashboard';
import { AlertDetail } from './components/alert-detail/alert-detail';

const routes: Routes = [
  {
    path: '', component: EmailAlertDashboard
  },
  {
    path: 'dashboard', component: EmailAlertDashboard
  },
  {
    path: 'alert-detail/:severity',
    component: AlertDetail
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
