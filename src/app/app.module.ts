import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';

import { SidebarComponent } from './sidebar/sidebar.component';
import { SummaryCardComponent } from './components/summary-card/summary-card.component';

import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { UsersComponent } from './pages/users/users.component';
import { ProductsComponent } from './pages/products/products.component';
import { AnalyticsComponent } from './pages/analytics/analytics.component';
import { ChartsModule } from 'ng2-charts';
import { SettingsComponent } from './pages/settings/settings.component';

@NgModule({
  declarations: [
    AppComponent,
    SidebarComponent,
    SummaryCardComponent,
    DashboardComponent,
    UsersComponent,
    ProductsComponent,
    AnalyticsComponent,
    SettingsComponent
  ],
  imports: [BrowserModule, ChartsModule, ReactiveFormsModule, FormsModule, AppRoutingModule, RouterModule],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
