import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { LieuComponent } from './lieu/lieu.component';
import { HomeComponent } from './home/home.component';
import { ContactComponent } from './contact/contact.component';
import { CalendrierComponent } from './calendrier/calendrier.component';
import { ConfirmationComponent } from './confirmation/confirmation.component';
import { SignUpComponent } from './sign-up/sign-up.component';
import { SignInComponent } from './sign-in/sign-in.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DashboardClientComponent } from './dashboardclient/dashboardclient.component';




const routes: Routes = [
  {path:'' , redirectTo: '/home',pathMatch:'full'},
  { path: 'home', component: HomeComponent },
  { path: 'lieu', component: LieuComponent },
  { path: 'contact', component: ContactComponent},
  { path: 'calendrier', component: CalendrierComponent},
  { path: 'confirmation', component: ConfirmationComponent},
  { path: 'dashboard', component: DashboardComponent},
  { path: 'dashboardclient', component:DashboardClientComponent },
  { path: 'signUp', component: SignUpComponent},
  { path: 'signIn', component: SignInComponent},
  { path: 'calendrier/:id', component: CalendrierComponent },


  
  
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
