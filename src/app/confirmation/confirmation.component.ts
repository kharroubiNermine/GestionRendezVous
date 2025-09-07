import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CalendrierService } from '../services/calendrier.service';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-confirmation',
  templateUrl: './confirmation.component.html',
  styleUrls: ['./confirmation.component.css']
})
export class ConfirmationComponent implements OnInit {
  selectedDate: Date | null = null;
  selectedTime: string | null = null;
  selectedLocation: any ;
  userId: string | null = null; 

  constructor(
    private router: Router,
    private calendrierService:  CalendrierService,
    private  UserService : UserService
  ) {}
  ngOnInit() {
    this.selectedDate = this.calendrierService.getSelectedDate();
    this.selectedTime = this.calendrierService.getSelectedTime();
    this.selectedLocation = this.calendrierService.getSelectedLocation();

   
    this.UserService.getLoggedInUser().subscribe(
      (response) => {
        console.log('Utilisateur connecté:', response);
        this.userId = response.id; 
        console.log(this.userId); // Assuming _id is the user ID in the response
      },
      (error) => {
        console.error('Erreur lors de la récupération de l\'utilisateur connecté', error);
        alert('Erreur lors de la récupération de l\'utilisateur connecté.');
      }
    );
  }
  
  confirmReservation() {
    if (!this.selectedDate || !this.selectedTime || !this.selectedLocation) {
      alert('Veuillez compléter tous les champs avant de confirmer.');
      return;
    }

    const reservationData = {
      date: this.selectedDate,
      time: this.selectedTime,
      location: this.selectedLocation,
      userId: this.userId,
       // Remplacez par l'ID utilisateur réel
    };

    this.calendrierService.saveRendezVous(reservationData).subscribe(
      (response) => {
        alert('Rendez-vous confirmé avec succès !');
        this.router.navigate(['/dashboardclient']);
      },
      (error) => {
        if (error.error && error.error.message) {
          alert(error.error.message); // Affiche le message du backend, ex. : "Ce créneau est déjà réservé."
        } else {
          alert('Erreur lors de la confirmation du rendez-vous.');
        }
      }
    );
  }



}