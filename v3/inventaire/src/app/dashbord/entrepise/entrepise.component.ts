import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-entrepise',
  imports: [CommonModule , NavbarComponent ,ReactiveFormsModule, FormsModule],
  templateUrl: './entrepise.component.html',
  styleUrl: './entrepise.component.css'
})
export class EntrepiseComponent  {
  goToZoneDetail(entrepriseId: number) {
    this.router.navigate(['/admin/zonedetail'], { state: { entrepriseId } });
  }
  searchTerm: string = '';
  filteredWarehouses: any[] = [];
  deleteError: string = '';
  warehouses: any[] = [];
  error: string = '';
  types: any[] = [];
  addWarehouseForm: FormGroup;
  addError: string = '';
  addSuccess: string = '';

  selectedWarehouse: any = null;
  selectedWarehouseJson: string = '';
  zoneError: string = '';

  addZoneForm!: FormGroup;
  addZoneError: string = '';
  addZoneSuccess: string = '';
  addZoneWarehouseId: number | null = null;

  constructor(private http: HttpClient, private fb: FormBuilder, private router: Router) {
    this.addWarehouseForm = this.fb.group({
      nom: ['', Validators.required],
      adresse: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      nomResponsable: ['', Validators.required],
      mailResp: ['', [Validators.required, Validators.email]],
      telResp: ['', Validators.required],
      type: [null, Validators.required]
    });
    this.addZoneForm = this.fb.group({
      idTag: ['', Validators.required],
      nomResponsable: ['', Validators.required],
      mailResp: ['', [Validators.required, Validators.email]],
      telResp: ['', Validators.required]
    });
    this.fetchWarehouses();
    this.fetchTypes();
  }

  fetchWarehouses() {
    this.http.get<any[]>('http://localhost:7000/api/warehouses').subscribe({
      next: (data) => {
        this.warehouses = data;
        this.filterWarehouses();
      },
      error: (err) => {
        this.error = 'Erreur lors de la récupération des entrepôts.';
        console.error(err);
      }
    });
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

  addWarehouse() {
    if (this.addWarehouseForm.invalid) {
      this.addError = 'Veuillez remplir tous les champs.';
      return;
    }
    const formValue = this.addWarehouseForm.value;
    const warehouseData = {
      nom: formValue.nom,
      adresse: formValue.adresse,
      email: formValue.email,
      nomResponsable: formValue.nomResponsable,
      mailResp: formValue.mailResp,
      telResp: formValue.telResp
    };
    const typeId = formValue.type.id;
    this.http.post<any>(`http://localhost:7000/api/warehouses?typeId=${typeId}`, warehouseData).subscribe({
      next: (data) => {
        this.addSuccess = 'Entreprise ajoutée avec succès !';
        this.addError = '';
        this.addWarehouseForm.reset();
        this.fetchWarehouses();
      },
      error: (err) => {
        this.addError = 'Erreur lors de l\'ajout de l\'entreprise.';
        this.addSuccess = '';
        console.error(err);
      }
    });
  }

  deleteWarehouse(id: number) {
    if (!confirm('Voulez-vous vraiment supprimer cette entreprise ?')) return;
    this.http.delete(`http://localhost:7000/api/warehouses/${id}`).subscribe({
      next: () => {
        this.fetchWarehouses();
        this.deleteError = '';
      },
      error: (err) => {
        this.deleteError = 'Erreur lors de la suppression.';
        console.error(err);
      }
    });
  }

  filterWarehouses(): void {
    const term = this.searchTerm ? this.searchTerm.toLowerCase() : '';
    this.filteredWarehouses = this.warehouses.filter((w: any) => w.nom && w.nom.toLowerCase().includes(term));
  }

  showZoneDetails(warehouseId: number) {
    this.zoneError = '';
    this.selectedWarehouse = null;
    this.selectedWarehouseJson = '';
    // Appel API pour récupérer les détails de l'entrepôt
    this.http.get<any>(`http://localhost:7000/api/warehouses/${warehouseId}`).subscribe({
      next: (data) => {
        this.selectedWarehouse = data;
        this.selectedWarehouseJson = JSON.stringify(data, null, 2);
        // Ouvre le modal Bootstrap
        const modal = document.getElementById('zoneDetailsModal');
        if (modal) {
          // @ts-ignore
          const bsModal = new (window as any).bootstrap.Modal(modal);
          bsModal.show();
        }
      },
      error: (err) => {
        this.zoneError = 'Erreur lors de la récupération des zones.';
        console.error(err);
      }
    });
  }

  goToProduitDetail(espaceId: number, warehouseId: number) {
    this.router.navigate(['/admin/produidetail'], { state: { espaceId, warehouseId } });
  }

  openAddZoneModal(warehouseId: number) {
    this.addZoneWarehouseId = warehouseId;
    this.addZoneForm.reset();
    this.addZoneError = '';
    this.addZoneSuccess = '';
    const modal = document.getElementById('addZoneModal');
    if (modal) {
      // @ts-ignore
      const bsModal = new (window as any).bootstrap.Modal(modal);
      bsModal.show();
    }
  }

  addZone() {
    if (this.addZoneForm.invalid || !this.addZoneWarehouseId) {
      this.addZoneError = 'Veuillez remplir tous les champs.';
      return;
    }
    const zoneData = this.addZoneForm.value;
    this.http.post<any>(`http://localhost:7000/api/espaces?warehouseId=${this.addZoneWarehouseId}`, zoneData).subscribe({
      next: (data) => {
        this.addZoneSuccess = 'Zone ajoutée avec succès !';
        this.addZoneError = '';
        this.addZoneForm.reset();
        this.fetchWarehouses();
        // Fermer le modal
        const modal = document.getElementById('addZoneModal');
        if (modal) {
          // @ts-ignore
          const bsModal = new (window as any).bootstrap.Modal(modal);
          bsModal.hide();
        }
      },
      error: (err) => {
        this.addZoneError = 'Erreur lors de l\'ajout de la zone.';
        this.addZoneSuccess = '';
        console.error(err);
      }
    });
  }

  deleteZone(zoneId: number) {
    if (!confirm('Voulez-vous vraiment supprimer cette zone ?')) return;
    this.http.delete(`http://localhost:7000/api/espaces/${zoneId}`).subscribe({
      next: () => {
        this.addZoneError = '';
        this.addZoneSuccess = '';
        this.fetchWarehouses();
        if (this.selectedWarehouse) {
          // Mettre à jour les détails affichés
          this.showZoneDetails(this.selectedWarehouse.id);
        }
      },
      error: (err) => {
        this.addZoneError = 'Erreur lors de la suppression de la zone.';
        this.addZoneSuccess = '';
        console.error(err);
      }
    });
  }
}
