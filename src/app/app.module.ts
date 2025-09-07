import { NgModule,LOCALE_ID } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CalendrierComponent } from './calendrier/calendrier.component';
import { ConfirmationComponent } from './confirmation/confirmation.component';
import { ContactComponent } from './contact/contact.component';
import { HomeComponent } from './home/home.component';
import { LieuComponent } from './lieu/lieu.component';
import { SignUpComponent } from './sign-up/sign-up.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SignInComponent } from './sign-in/sign-in.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import {  DashboardClientComponent} from './dashboardclient/dashboardclient.component';
import { registerLocaleData } from '@angular/common';
import { DatePipe } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
import { NavbarComponent } from './navbar/navbar.component';

registerLocaleData(localeFr);
@NgModule({
  declarations: [
    AppComponent,
    CalendrierComponent,
    ConfirmationComponent,
    ContactComponent,
    HomeComponent,
    LieuComponent,
    DashboardComponent,
    SignUpComponent,
    SignInComponent,
    DashboardClientComponent,
    NavbarComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CommonModule,
    HttpClientModule,
    FormsModule,
    RouterModule,
    ReactiveFormsModule
  ],
  providers:  [{ provide: LOCALE_ID, useValue: 'fr-FR' },
DatePipe // Ajout de DatePipe dans les providers 
],
bootstrap:[AppComponent]
})
export class AppModule { }






