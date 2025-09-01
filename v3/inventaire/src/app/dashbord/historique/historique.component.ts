import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-historique',
  imports: [CommonModule, NavbarComponent , FormsModule],
  templateUrl: './historique.component.html',
  styleUrl: './historique.component.css'
})
export class HistoriqueComponent {
  inventaireGroups: any[] = [];
  filteredInventaireGroups: any[] = [];
  error: string = '';
  selectedProduits: any[] = [];
  showProduitsModal: boolean = false;
  selectedInventaire: any = null;
  searchDate: string = '';

  constructor(private http: HttpClient) {
    this.fetchProduitsInventaire();
  }

  fetchProduitsInventaire() {
    this.http.get<any[]>('http://localhost:7000/api/produits-inventaire').subscribe({
      next: (data) => {
        // Grouper par inventaire.id
        const groups: {[key: number]: any} = {};
        data.forEach(prod => {
          const invId = prod.inventaire.id;
          if (!groups[invId]) {
            groups[invId] = {
              inventaire: prod.inventaire,
              produits: []
            };
          }
          groups[invId].produits.push(prod);
        });
        this.inventaireGroups = Object.values(groups);
        this.filterByDate();
      },
      error: (err) => {
        this.error = 'Erreur lors de la récupération des produits inventaire.';
        console.error(err);
      }
    });
  }

  filterByDate() {
    if (!this.searchDate) {
      this.filteredInventaireGroups = this.inventaireGroups;
    } else {
      this.filteredInventaireGroups = this.inventaireGroups.filter(group => {
        // Assuming group.inventaire.date is in 'YYYY-MM-DD' format
        return group.inventaire.date === this.searchDate;
      });
    }
  }

  showProduits(inv: any) {
    this.selectedInventaire = inv.inventaire;
    this.selectedProduits = inv.produits;
    this.showProduitsModal = true;
  }

  closeProduitsModal() {
    this.showProduitsModal = false;
    this.selectedProduits = [];
    this.selectedInventaire = null;
  }
}
