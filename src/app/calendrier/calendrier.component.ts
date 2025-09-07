import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CalendrierService } from '../services/calendrier.service';
import { DatePipe } from '@angular/common';


@Component({
  selector: 'app-calendrier',
  templateUrl: './calendrier.component.html',
  styleUrls: ['./calendrier.component.css']
})
export class CalendrierComponent implements OnInit {
  selectedDate: Date | null = null;
  selectedTime: string | null = null;
  calendarDays: Date[] = [];
  currentMonth: Date = new Date();

  months: string[] = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
  ];

  years: number[] = [];
  selectedMonth: number;
  selectedYear: number;

  timeSlots: string[] = [
    '9:00 - 9:45',
    '10:00 - 10:45',
    '11:00 - 11:45',
    '14:00 - 14:45',
    '15:00 - 15:45',
    '16:00 - 16:45'
  ];

  errorMessage: string | null = null; // Message d'erreur

  constructor(private router: Router, private calendrierService: CalendrierService,private datePipe: DatePipe) {
    const currentYear = new Date().getFullYear();
    this.years = Array.from({ length: 3 }, (_, i) => currentYear + i);

    const currentDate = new Date();
    this.selectedMonth = currentDate.getMonth();
    this.selectedYear = currentDate.getFullYear();
  }
  getFormattedDate(): string {
    if (!this.selectedDate) return '';
    return this.datePipe.transform(this.selectedDate, 'EEEE d MMMM', 'fr-FR') || '';
  }
  ngOnInit() {
    this.generateCalendarDays();
  }

  // Génère les jours pour le mois sélectionné
  generateCalendarDays() {
  const year = this.selectedYear;
  const month = this.selectedMonth;

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);

  // Ajouter les jours du mois précédent pour compléter la première semaine
  const startDay = firstDayOfMonth.getDay(); // Jour de la semaine du premier jour du mois (0 = dimanche, 1 = lundi, etc.)
  const daysFromPreviousMonth = startDay === 0 ? 6 : startDay - 1; // Nombre de jours à ajouter du mois précédent

  // Ajouter les jours du mois suivant pour compléter la dernière semaine
  const endDay = lastDayOfMonth.getDay(); // Jour de la semaine du dernier jour du mois
  const daysFromNextMonth = endDay === 0 ? 0 : 7 - endDay; // Nombre de jours à ajouter du mois suivant

  this.calendarDays = [];

  // Ajouter les jours du mois précédent
  for (let i = daysFromPreviousMonth; i > 0; i--) {
    const date = new Date(year, month, -i + 1);
    this.calendarDays.push(date);
  }

  // Ajouter les jours du mois sélectionné
  for (let i = 1; i <= lastDayOfMonth.getDate(); i++) {
    const date = new Date(year, month, i);
    this.calendarDays.push(date);
  }

  // Ajouter les jours du mois suivant
  for (let i = 1; i <= daysFromNextMonth; i++) {
    const date = new Date(year, month + 1, i);
    this.calendarDays.push(date);
  }
}

  // Met à jour le calendrier lorsqu'on change le mois ou l'année
  updateCalendar() {
    this.currentMonth = new Date(this.selectedYear, this.selectedMonth);
    this.generateCalendarDays();
  }

  selectDate(date: Date) {
    this.selectedDate = date;
    this.calendrierService.setSelectedDate(date);
  }

  selectTime(time: string) {
    this.selectedTime = time;
    this.calendrierService.setSelectedTime(time);
  }

  // Vérifie si une date est sélectionnée
  isSelectedDate(date: Date): boolean {
    if (!this.selectedDate) return false;
    return date.getDate() === this.selectedDate.getDate() &&
           date.getMonth() === this.selectedDate.getMonth() &&
           date.getFullYear() === this.selectedDate.getFullYear();
  }

  // Vérifie si une date est disponible (exclut les samedis, dimanches et les dates passées)
  isAvailableDate(date: Date): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // On ignore l'heure pour ne comparer que les dates

    // Désactiver les dates passées
    if (date < today) {
      return false;
    }

    const day = date.getDay(); // 0 = Dimanche, 6 = Samedi

    // Désactiver les samedis (6) et dimanches (0)
    if (day === 0 || day === 6) {
      return false;
    }

    return true;
  }

  // Confirmer la réservation
  confirmReservation() {
    if (!this.selectedDate) {
      this.errorMessage = 'Veuillez sélectionner une date avant de continuer.';
      return;
    }

    if (!this.selectedTime) {
      this.errorMessage = 'Veuillez sélectionner une heure avant de continuer.';
      return;
    }

    this.errorMessage = '';
    console.log('Réservation confirmée :', this.selectedDate, this.selectedTime);

    // Redirection vers la page de confirmation
    this.router.navigate(['/confirmation']);
  }
}