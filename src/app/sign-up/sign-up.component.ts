import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import {UserService } from '../services/user.service';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css']
})
export class SignUpComponent {
  formRegister: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: UserService,
    private router: Router
  ) {
    // Initialisation du formulaire avec les champs requis
    this.formRegister = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    });
  }

  // Gestion de l'inscription
  handleRegister() {
    const user = this.formRegister.value;

    // Validation des champs du formulaire
    console.log(this.formRegister);
    if (this.formRegister.invalid) {
      alert("⚠️ Veuillez remplir tous les champs requis correctement.");
      return;
    }

    // Vérification de la correspondance des mots de passe
    if (user.password !== user.confirmPassword) {
      alert("⚠️ Les mots de passe ne correspondent pas.");
      return;
    }

    // Création de l'objet utilisateur
    const userInfo = {
      name: user.name,
      email: user.email,
      password: user.password
    };

    // Appel du service d'inscription
    console.log(userInfo);
    this.authService.createUser(userInfo).subscribe({
      next: () => {
        alert("✅ Inscription réussie !");
        this.router.navigateByUrl('/signIn'); // Redirection après succès
      },
      error: (err) => {
        console.error(err);
        alert("❌ Une erreur est survenue lors de l'inscription.");
      }
    });
  }
}
