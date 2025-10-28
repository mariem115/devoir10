import { Routes } from '@angular/router';
import { VoyagesComponent } from './voyages/voyages';
import { AddVoyage } from './add-voyage/add-voyage';
import { UpdateVoyage } from './update-voyage/update-voyage';
import { RechercheParType } from './recherche-par-type/recherche-par-type';
import { RechercheParNom } from './recherche-par-nom/recherche-par-nom';
import { RegisterComponent } from './register/register';
import { Login } from './login/login';

export const routes: Routes = [
  { path: 'voyages', component: VoyagesComponent },
  { path: 'add-voyage', component: AddVoyage },
  { path: 'updatevoyage/:id', component: UpdateVoyage },
  { path: '', redirectTo: 'voyages', pathMatch: 'full' },
  { path: 'rechercheParType', component: RechercheParType },
  { path: 'rechercheParDestination', component: RechercheParNom },
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: Login },
];
