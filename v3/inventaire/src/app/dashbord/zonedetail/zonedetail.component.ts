import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NavbarComponent } from '../navbar/navbar.component';

@Component({
  selector: 'app-zonedetail',
  imports: [CommonModule , NavbarComponent ,ReactiveFormsModule, FormsModule],
  templateUrl: './zonedetail.component.html',
  styleUrl: './zonedetail.component.css'
})
export class ZonedetailComponent {
  addZoneForm!: any;
  addZoneError: string = '';
  addZoneSuccess: string = '';
  showAddZoneModal: boolean = false;

  ngOnInit() {
    // For reactive form
    this.addZoneForm = {
      idTag: '',
      nomResponsable: '',
      mailResp: '',
      telResp: ''
    };
  }

  goToProduitDetail(espaceId: number) {
    this.router.navigate(['/admin/produidetail'], { state: { espaceId, warehouseId: this.entrepriseId } });
  }

  openAddZoneModal() {
    this.showAddZoneModal = true;
    this.addZoneError = '';
    this.addZoneSuccess = '';
    this.addZoneForm = {
      idTag: '',
      nomResponsable: '',
      mailResp: '',
      telResp: ''
    };
  }

  closeAddZoneModal() {
    this.showAddZoneModal = false;
  }

  addZone() {
    if (!this.entrepriseId || !this.addZoneForm.idTag || !this.addZoneForm.nomResponsable || !this.addZoneForm.mailResp || !this.addZoneForm.telResp) {
      this.addZoneError = 'Veuillez remplir tous les champs.';
      return;
    }
    const zoneData = this.addZoneForm;
    this.http.post<any>(`http://localhost:7000/api/espaces?warehouseId=${this.entrepriseId}`, zoneData).subscribe({
      next: (data: any) => {
        this.addZoneSuccess = 'Zone ajoutée avec succès !';
        this.addZoneError = '';
        this.fetchZones();
        this.closeAddZoneModal();
      },
      error: (err: any) => {
        this.addZoneError = 'Erreur lors de l\'ajout de la zone.';
        this.addZoneSuccess = '';
        console.error(err);
      }
    });
  }

  deleteZone(zoneId: number) {
    if (window.confirm('Voulez-vous vraiment supprimer cette zone ?')) {
      this.http.delete(`http://localhost:7000/api/espaces/${zoneId}`).subscribe({
        next: () => {
          this.fetchZones();
        },
        error: (err: any) => {
          this.error = 'Erreur lors de la suppression de la zone.';
          console.error(err);
        }
      });
    }
  }
  zones: any[] = [];
  entrepriseId: number | null = null;
  error: string = '';

  constructor(private router: Router, private http: HttpClient) {
    const nav = this.router.getCurrentNavigation();
    this.entrepriseId = nav?.extras?.state?.['entrepriseId'] ?? null;
    if (this.entrepriseId) {
      this.fetchZones();
    }
  }

  fetchZones() {
    this.http.get<any>(`http://localhost:7000/api/warehouses/${this.entrepriseId}`).subscribe({
      next: (data: any) => {
        this.zones = data.espaceWarehouses || [];
      },
      error: (err: any) => {
        this.error = 'Erreur lors de la récupération des zones.';
        console.error(err);
      }
    });
  }

}
