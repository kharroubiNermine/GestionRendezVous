import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CalendrierService {
  private baseUrl = 'http://localhost:8000/api'; // Base URL de l'API backend

  private selectedLocation: String | null=null;
  private selectedDate: Date | null = null;
  private selectedTime: string | null = null;

  constructor(private http: HttpClient) {}

  setSelectedLocation(location: String):void {
    this.selectedLocation = location;
  }

  getSelectedLocation(): String | null {
    return this.selectedLocation;
  }

  setSelectedDate(date: Date) {
    this.selectedDate = date;
  }

  getSelectedDate() {
    return this.selectedDate;
  }

  setSelectedTime(time: string) {
    this.selectedTime = time;
  }

  getSelectedTime() {
    return this.selectedTime;
  }
  
     // Récupérer tous les rendez-vous
  getRendezVous(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/calendriers`);
  }
    
  

  // Enregistrement d'un rendez-vous
  saveRendezVous(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/calendrier`, data);
  }
   // Récupérer les rendez-vous d'un client
   getClientCalendriers(userId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/calendrier/client/${userId}`);
  }
  deleteRendezVous(rendezvousId: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/calendrier/${rendezvousId}`);
  }
  
  updateRendezVous(appointment: any): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/${appointment._id}`, appointment);
  }
  confirmAppointment(appointmentId: string, updatedAppointment: any) {
    return this.http.put(`http://localhost:8000/api/calendrier/${appointmentId}`, updatedAppointment);
  }
  
// CalendrierService
updateAppointmentStatus(appointmentId: string, status: string): Observable<any> {
  return this.http.put<any>(`${this.baseUrl}/calendrier/${appointmentId}`, { status });
}


  

 
  
}

