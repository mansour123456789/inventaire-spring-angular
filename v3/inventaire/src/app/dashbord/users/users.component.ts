import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';

@Component({
  selector: 'app-users',
  imports: [CommonModule , NavbarComponent],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent {
  users: any[] = [];
  error: string = '';

  constructor(private http: HttpClient) {
    this.fetchUsers();
  }

  fetchUsers() {
    this.http.get<any[]>('http://localhost:7000/api/users').subscribe({
      next: (data) => {
        this.users = data;
      },
      error: (err) => {
        this.error = 'Erreur lors de la récupération des utilisateurs.';
        console.error(err);
      }
    });
  }
}
