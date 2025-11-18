import { Routes } from '@angular/router';
import { VoyagesComponent } from './voyages/voyages';
import { AddVoyage } from './add-voyage/add-voyage';
import { UpdateVoyage } from './update-voyage/update-voyage';
import { RechercheParType } from './recherche-par-type/recherche-par-type';
import { RechercheParNom } from './recherche-par-nom/recherche-par-nom';
import { RegisterComponent } from './register/register';
import { Login } from './login/login';
import { voyageGuard } from './guards/voyage.guard';
import { ForbiddenComponent } from './forbidden/forbidden';
import { ListeTypes } from './liste-types/liste-types';

export const routes: Routes = [
  { path: 'voyages', component: VoyagesComponent },
  { path: 'add-voyage', component: AddVoyage, canActivate: [voyageGuard] },
  { path: 'updatevoyage/:id', component: UpdateVoyage, canActivate: [voyageGuard] },
  { path: '', redirectTo: 'voyages', pathMatch: 'full' },
  { path: 'rechercheParType', component: RechercheParType },
  { path: 'rechercheParDestination', component: RechercheParNom },
  { path: 'liste-types', component: ListeTypes },
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: Login },
  { path: 'forbidden', component: ForbiddenComponent },
];
