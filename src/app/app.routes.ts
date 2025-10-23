import { Routes } from '@angular/router';
import { VoyagesComponent } from './voyages/voyages';
import { AddVoyage } from './add-voyage/add-voyage';
import { UpdateVoyage } from './update-voyage/update-voyage';
import { RechercheParType } from './recherche-par-type/recherche-par-type';

export const routes: Routes = [
  { path: 'voyages', component: VoyagesComponent },
  { path: 'add-voyage', component: AddVoyage },
  { path: 'updatevoyage/:id', component: UpdateVoyage },
  { path: '', redirectTo: 'voyages', pathMatch: 'full' },
  { path: 'rechercheParType', component: RechercheParType },
];
