import { Component } from '@angular/core';
import { ContactService } from '../services/contact.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  formData = {
    first_name: '',
    last_name: '',
    email: '',
    message: ''
  };

  constructor(private contactService: ContactService) {}

  submitForm() {
    this.contactService.sendMessage(this.formData).subscribe(
      response => {
        console.log('Email envoyé avec succès', response);
        alert('Votre message a été envoyé avec succès !');
      },
      error => {
        console.error('Erreur lors de l\'envoi', error);
        alert('Une erreur s\'est produite lors de l\'envoi.');
      }
    );
  }
}
