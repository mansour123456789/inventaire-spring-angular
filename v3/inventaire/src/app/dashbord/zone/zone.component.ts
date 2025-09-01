import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-zone',
  imports: [CommonModule],
  templateUrl: './zone.component.html',
  styleUrl: './zone.component.css'
})
export class ZoneComponent {
  espaces: any[] = [];
  error: string = '';

  constructor(private http: HttpClient) {
    this.fetchEspaces();
  }

  fetchEspaces() {
    this.http.get<any[]>('http://localhost:7000/api/espaces').subscribe({
      next: (data) => {
        this.espaces = data;
      },
      error: (err) => {
        this.error = 'Erreur lors de la récupération des espaces.';
        console.error(err);
      }
    });
  }
}
