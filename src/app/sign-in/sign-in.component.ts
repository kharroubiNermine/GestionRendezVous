import { Component } from '@angular/core';
import { Router } from '@angular/router'; // Importation du Router
import { UserService } from '../services/user.service'; // Vérifie le bon chemin du service
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.css']
})
export class SignInComponent {
  userData = {
    email: '',
    password: ''
  };

  constructor(private userService: UserService, private router: Router) {}

  submitForm() {
    console.log('Connexion soumise', this.userData);
  
    if (!this.userData.email || !this.userData.password) {
      console.error('Email ou mot de passe manquant');
      return;
    }
  
    this.userService.login(this.userData).subscribe(
      (response) => {
        console.log('Connexion réussie', response);
        
        // Vérifie que le token est bien dans la réponse
        if (response.token) {
          // Sauvegarde le token dans le localStorage
          localStorage.setItem('usertoken', response.token);
            try {
            const decodedToken:any = jwtDecode(response.token);
            console.log(decodedToken.role);
            if (decodedToken.role === 'admin') {
              // Redirige vers la page du dashboard
              this.router.navigate(['/dashboard']);
            } else {
            // Redirige vers la page des lieux pour les autres utilisateurs
              this.router.navigate(['/lieu']);
            }
            } catch (error) {
                console.error("Invalid token:", error);
            }

        } else {
          console.error('Erreur: Aucun token reçu.');
        }
      },

      (error) => {
        console.error('Erreur lors de la connexion', error);
      }
    );
  }
}
