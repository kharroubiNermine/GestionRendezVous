import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CalendrierService } from '../services/calendrier.service';

@Component({
  selector: 'app-lieu',
  templateUrl: './lieu.component.html',
  styleUrls: ['./lieu.component.css']
})
export class LieuComponent {


  constructor(private router: Router, private calendrierService: CalendrierService) {}

  choisirLieu(lieu: String): void {
   
    this.calendrierService.setSelectedLocation(lieu);
    console.log(lieu); // Enregistrer le lieu dans le service
    this.router.navigate(['/calendrier']);
  }}
