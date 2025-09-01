import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-produit',
  imports: [CommonModule , NavbarComponent , FormsModule],
  templateUrl: './produit.component.html',
  styleUrl: './produit.component.css'
})
export class ProduitComponent {
  produits: any[] = [];
  error: string = '';
  searchTerm: string = '';
  filteredProduits: any[] = [];

  constructor(private http: HttpClient) {
    this.fetchProduits();
  }

  fetchProduits() {
    this.http.get<any[]>('http://localhost:7000/api/produits-warehouse').subscribe({
      next: (data) => {
        this.produits = data;
        this.filterProduits();
      },
      error: (err) => {
        this.error = 'Erreur lors de la récupération des produits.';
        console.error(err);
      }
    });
  }

  filterProduits() {
    const term = this.searchTerm ? this.searchTerm.toLowerCase() : '';
    this.filteredProduits = this.produits.filter(p => p.nomProduit && p.nomProduit.toLowerCase().includes(term));
  }

  deleteProduit(id: number) {
    if (!confirm('Voulez-vous vraiment supprimer ce produit ?')) return;
    this.http.delete(`http://localhost:7000/api/produits-warehouse/${id}`).subscribe({
      next: () => {
        this.produits = this.produits.filter(p => p.id !== id);
        this.filterProduits();
      },
      error: (err) => {
        this.error = 'Erreur lors de la suppression du produit.';
        console.error(err);
      }
    });
  }
}
