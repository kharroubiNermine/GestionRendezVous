import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CalendrierService } from '../services/calendrier.service'; // Assurez-vous que le service est correctement importé

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  appointments: any[] = [];  // Liste de tous les rendez-vous
  totalAppointments = 0;
  todayAppointments = 0;
  upcomingAppointments = 0;
  locations = ['France', 'Tunis', 'Djerba'];  // Exemple de lieux, à remplacer par tes données réelles
  searchTerm: string = '';  // Initialisation de la propriété searchTerm

  constructor(private http: HttpClient, private calendrierService: CalendrierService) {}

  ngOnInit() {
    this.fetchAppointments();  // Charger tous les rendez-vous (optionnel)
  }

  fetchAppointments() {
    this.calendrierService.getRendezVous().subscribe((data: any) => {
      this.appointments = data;
      this.totalAppointments = data.length;
      this.todayAppointments = data.filter(
        (app: any) => new Date(app.date).toDateString() === new Date().toDateString()
      ).length;
      this.upcomingAppointments = data.filter(
        (app: any) => new Date(app.date) > new Date()
      ).length;
    });
  }

  filteredAppointments() {
    return this.appointments.filter((appointment: any) =>
      appointment.location.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  viewDetails(appointment: any): void {
    alert(`Détails du rendez-vous : ${JSON.stringify(appointment)}`);
  }

  viewByLocation(location: string) {
    this.appointments = this.appointments.filter(
      (app) => app.location === location
    );
  }
   // Composant DashboardComponent

   confirmAppointment(appointmentId: string): void {
    this.calendrierService.updateAppointmentStatus(appointmentId, 'confirmed').subscribe(() => {
      this.fetchAppointments(); // Recharger les rendez-vous après la confirmation
    });
  }
  
  cancelAppointment(appointmentId: string): void {
    this.calendrierService.updateAppointmentStatus(appointmentId, 'cancelled').subscribe(() => {
      this.fetchAppointments(); // Recharger les rendez-vous après l'annulation
    });
  }
  

}
