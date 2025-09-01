import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-produidetail',
   imports: [CommonModule , NavbarComponent ,ReactiveFormsModule, FormsModule],

  templateUrl: './produidetail.component.html',
  styleUrl: './produidetail.component.css'
})
export class ProduidetailComponent {
  products: any[] = [];
  loading = false;
  error = '';

  addProduitForm!: FormGroup;
  addProduitError: string = '';
  addProduitSuccess: string = '';
  addProduitEspaceId: number | null = null;

  constructor(private router: Router, private http: HttpClient, private fb: FormBuilder) {
    this.addProduitForm = this.fb.group({
      nomProduit: ['', Validators.required],
      rfidTag: ['', Validators.required],
      tag: ['', Validators.required]
    });
    const state = history.state;
    const espaceId = state?.espaceId;
    const warehouseId = state?.warehouseId;
    if (espaceId && warehouseId) {
      this.fetchProducts(espaceId, warehouseId);
      this.addProduitEspaceId = espaceId;
    } else {
      this.error = "ID d'espace ou d'entrepôt manquant.";
    }
  }

  fetchProducts(espaceId: number, warehouseId: number) {
    this.loading = true;
    this.http.get<any>(`http://localhost:7000/api/warehouses/${warehouseId}`).subscribe({
      next: (data) => {
        // data.espaceWarehouses is an array of zones
        const espace = data.espaceWarehouses?.find((e: any) => e.id === espaceId);
        this.products = espace?.produits || [];
        this.loading = false;
      },
      error: (err) => {
        this.error = "Erreur lors de la récupération des produits.";
        this.loading = false;
      }
    });
  }

  openAddProduitModal(espaceId: number) {
    this.addProduitEspaceId = espaceId;
    this.addProduitForm.reset();
    this.addProduitError = '';
    this.addProduitSuccess = '';
    const modal = document.getElementById('addProduitModal');
    if (modal) {
      // @ts-ignore
      const bsModal = new (window as any).bootstrap.Modal(modal);
      bsModal.show();
    }
  }

  addProduit() {
    if (this.addProduitForm.invalid || !this.addProduitEspaceId) {
      this.addProduitError = 'Veuillez remplir tous les champs.';
      return;
    }
    const produitData = this.addProduitForm.value;
    this.http.post<any>(`http://localhost:7000/api/produits-warehouse?espaceId=${this.addProduitEspaceId}`, produitData).subscribe({
      next: (data) => {
        this.addProduitSuccess = 'Produit ajouté avec succès !';
        this.addProduitError = '';
        this.addProduitForm.reset();
        // Actualiser la liste des produits
        this.fetchProducts(this.addProduitEspaceId!, history.state?.warehouseId);
        const modal = document.getElementById('addProduitModal');
        if (modal) {
          // @ts-ignore
          const bsModal = new (window as any).bootstrap.Modal(modal);
          bsModal.hide();
        }
      },
      error: (err) => {
        this.addProduitError = "Erreur lors de l'ajout du produit.";
        this.addProduitSuccess = '';
        console.error(err);
      }
    });
  }

  deleteProduit(produitId: number) {
    if (!confirm('Voulez-vous vraiment supprimer ce produit ?')) return;
    this.http.delete(`http://localhost:7000/api/produits-warehouse/${produitId}`).subscribe({
      next: () => {
        this.fetchProducts(this.addProduitEspaceId!, history.state?.warehouseId);
      },
      error: (err) => {
        this.error = "Erreur lors de la suppression du produit.";
        console.error(err);
      }
    });
  }
}
