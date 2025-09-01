import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';

@Component({
  selector: 'app-type',
  imports: [CommonModule ,NavbarComponent],
  templateUrl: './type.component.html',
  styleUrl: './type.component.css'
})
export class TypeComponent {
  types: any[] = [];
  error: string = '';

  constructor(private http: HttpClient) {
    this.fetchTypes();
  }

  fetchTypes() {
    this.http.get<any[]>('http://localhost:7000/api/types').subscribe({
      next: (data) => {
        this.types = data;
      },
      error: (err) => {
        this.error = 'Erreur lors de la récupération des types.';
        console.error(err);
      }
    });
  }
}
