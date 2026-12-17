import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { EmailAlertDashboard } from './components/email-alert-dashboard/email-alert-dashboard';
import { AlertDetail } from './components/alert-detail/alert-detail';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    App,
    EmailAlertDashboard,
    AlertDetail,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [App]
})
export class AppModule { }
