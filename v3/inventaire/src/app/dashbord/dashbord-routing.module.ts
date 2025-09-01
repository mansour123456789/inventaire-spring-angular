import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashbordComponent } from './dashbord/dashbord.component';
import { UsersComponent } from './users/users.component';
import { ProduitComponent } from './produit/produit.component';
import { EntrepiseComponent } from './entrepise/entrepise.component';
import { TypeComponent } from './type/type.component';
import { HistoriqueComponent } from './historique/historique.component';
import { ZoneComponent } from './zone/zone.component';
import { ProduidetailComponent } from './produidetail/produidetail.component';
import { ZonedetailComponent } from './zonedetail/zonedetail.component';

const routes: Routes = [
 { path: 'dashbord', component: DashbordComponent },
  { path: 'users', component: UsersComponent },
  { path: 'produit', component: ProduitComponent },
  { path: 'entreprise', component: EntrepiseComponent },
  { path: 'type', component: TypeComponent },
  { path: 'historique', component: HistoriqueComponent },
  
  { path: 'zone', component: ZoneComponent },
    { path: 'zonedetail', component: ZonedetailComponent },
  
  { path: 'produidetail', component: ProduidetailComponent },
  { path: '**', redirectTo: 'login' },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashbordRoutingModule { }
