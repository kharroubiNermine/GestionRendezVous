import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, throwError } from 'rxjs';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:8000/api/users';  // URL du backend

  constructor(private http: HttpClient) { }

  // Créer un utilisateur
  createUser(user: any): Observable<any> {
    return this.http.post(`${this.apiUrl}`, user);
  }

  // Méthode pour connecter un utilisateur
  login(userData: { email: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, userData);
  }

  // Récupérer tous les utilisateurs
  getAllUsers(): Observable<any> {
    return this.http.get(`${this.apiUrl}`);
  }

  // Récupérer un utilisateur par ID
  getUser(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  // Supprimer un utilisateur par ID
  deleteUser(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // Récupérer l'utilisateur connecté
  getLoggedInUser(): Observable<any | null> {
    const token = localStorage.getItem('usertoken');
    if (token) {
      try {
        const loggedUser = jwtDecode(token); // Décoder le token
        return of(loggedUser);
      } catch (error) {
        console.error("Invalid token:", error);
        return of(null);
      }
    } else {
      return of(null);
    }
  }

  // Vérifier si l'utilisateur est authentifié
  isAuthenticated(): boolean {
    const token = localStorage.getItem('usertoken');
    return !!token; // Retourne true si le token existe, sinon false
  }

  // Récupérer le rôle de l'utilisateur
  getUserRole(): string | null {
    const token = localStorage.getItem('usertoken');
    if (token) {
      try {
        const decodedToken: any = jwtDecode(token);
        return decodedToken.role || null; // Assurez-vous que le token contient un champ 'role'
      } catch (error) {
        console.error("Invalid token:", error);
        return null;
      }
    } else {
      return null;
    }
  }

  // Déconnecter l'utilisateur
  logout(): void {
    localStorage.removeItem('usertoken');
  }
}