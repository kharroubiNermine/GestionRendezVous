import { Component, OnInit } from '@angular/core';
import { CalendrierService } from '../services/calendrier.service';
import { UserService } from '../services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard-client',
  templateUrl: './dashboardclient.component.html',
  styleUrls: ['./dashboardclient.component.css']
})
export class DashboardClientComponent implements OnInit {
  rendezvousList: any[] = [];
  rendezvous:any;
  
  searchTerm: string = '';
  totalAppointments: number = 0;
  todayAppointments: number = 0;
  upcomingAppointments: number = 0;
  loggedUserId: string | null = null;
  locations = ['France', 'Tunis', 'Djerba'];
  currentRendezvous :any;
  selectedLocation: string | null = null; // To store the selected location

  constructor(
    private calendrierService: CalendrierService,
    private userService: UserService,
    private router:Router
    ) {}

  ngOnInit(): void {
    this.loadUser();
    
  }

  loadUser() {
     this.userService.getLoggedInUser().subscribe(user => {
         if (user) {
             this.loggedUserId = user.id;
             console.log("Current User ID:", this.loggedUserId);
             this.loadRendezvous();
         }
     });
  }
  
  loadRendezvous() {
    console.log(this.loggedUserId);
    
     if(this.loggedUserId){
        this.calendrierService.getClientCalendriers(this.loggedUserId).subscribe(
            (data) => {
              this.rendezvousList = data;
              console.log(data);
              this.updateStats();
            },
            (error) => {
              console.error('Error fetching rendezvous:', error);
            }
        );
    } else {
        console.log("No User Logged In")
    }
  }


  updateStats() {
     this.totalAppointments = this.rendezvousList.length;
     const today = new Date();
     this.todayAppointments = this.rendezvousList.filter(
     (rdv) => new Date(rdv.date).toDateString() === today.toDateString()
      ).length;
     this.upcomingAppointments = this.rendezvousList.filter(
      (rdv) => new Date(rdv.date) > today
     ).length;
 }
  filterByLocation(location: string) {
    this.selectedLocation = location; // Update the selected location
  }

 getFilteredRendezvous(): any[] {
   let filteredRendezvous = [...this.rendezvousList]; // Create a copy

     // Apply location filter if a location is selected
     if (this.selectedLocation) {
         filteredRendezvous = filteredRendezvous.filter(rdv =>
           rdv.location === this.selectedLocation
         );
     }
     // Apply search term filter
    const searchTermLower = this.searchTerm.toLowerCase();
    filteredRendezvous = filteredRendezvous.filter(rdv =>
    rdv.location.toLowerCase().includes(searchTermLower) ||
    new Date(rdv.date).toLocaleDateString().includes(searchTermLower) ||
    rdv.time.includes(searchTermLower) ||
    rdv.status.toLowerCase().includes(searchTermLower)
   );
    return filteredRendezvous;
 }




  cancelAppointment(rendezvous: any) {
    if (!rendezvous || !rendezvous._id) {
      console.error('Rendezvous not defined or missing _id:', rendezvous);
      return;
    }
  
    if (confirm('Voulez-vous vraiment annuler ce rendez-vous ?')) {
      this.calendrierService.deleteRendezVous(rendezvous._id).subscribe(
        (response) => {
          console.log('Response from server:', response); // Log la réponse du serveur
          // Supprimer le rendez-vous de la liste locale pour mise à jour instantanée
          this.rendezvousList = this.rendezvousList.filter(rdv => rdv._id !== rendezvous._id);
          this.updateStats();
          console.log('Rendez-vous annulé avec succès');
        },
        (error) => {
          console.error('Erreur lors de l\'annulation du rendez-vous:', error);
        }
      );
    }
  }
  getTranslatedStatus(status: string): string {
    const statusMap: { [key: string]: string } = {
      'pending': 'En attente',
      'confirmed': 'Confirmé',
      'cancelled': 'Annulé'
    };
    return statusMap[status] || status; // Retourne la traduction ou le statut original si inconnu
  }
  
  }
  


