import { Injectable } from '@angular/core';
import { voyage } from '../model/voyage.model';
import { type } from '../model/type.model';

@Injectable({
  providedIn: 'root',
})
export class VoyagesService {
  voyages: voyage[];
  voyage!: voyage;
  types: type[];
  voyagesRecherche!: voyage[];

  constructor() {
    this.types = [
      { idType: 1, nomType: ' circuit' },
      { idType: 2, nomType: 'séjours' },
      { idType: 3, nomType: 'croisière' },
      { idType: 4, nomType: 'visite guidée' },
      { idType: 5, nomType: 'week-end' },
    ];

    this.voyages = [
      {
        idvoyage: 1,
        destination: 'Paris,France',
        prix: 3000.6,
        dateDepart: new Date('01/14/2011'),
        dateRetour: new Date('01/18/2011'),
        type: { idType: 1, nomType: 'circuit' },
      },
      {
        idvoyage: 2,
        destination: 'tokyo,Japon',
        prix: 450,
        dateDepart: new Date('12/17/2010'),
        dateRetour: new Date('01/18/2011'),
        type: { idType: 2, nomType: 'séjours' },
      },
      {
        idvoyage: 3,
        destination: 'New York,USA',
        prix: 900.123,
        dateDepart: new Date('02/20/2020'),
        dateRetour: new Date('01/18/2011'),
        type: { idType: 1, nomType: 'croisière' },
      },
    ];
  }

  listevoyage(): voyage[] {
    return this.voyages;
  }

  ajoutervoyage(voy: voyage) {
    this.voyages.push(voy);
  }

  supprimervoyage(voy: voyage) {
    const index = this.voyages.indexOf(voy, 0);
    if (index > -1) {
      this.voyages.splice(index, 1);
    }
  }

  consultervoyage(id: number): voyage {
    this.voyage = this.voyages.find((v) => v.idvoyage == id)!;
    return this.voyage;
  }

  triervoyage() {
    this.voyages = this.voyages.sort((n1, n2) => {
      if (n1.idvoyage! > n2.idvoyage!) {
        return 1;
      }
      if (n1.idvoyage! < n2.idvoyage!) {
        return -1;
      }
      return 0;
    });
  }

  updatevoyage(v: voyage) {
    this.supprimervoyage(v);
    this.ajoutervoyage(v);
    this.triervoyage();
  }

  listetype(): type[] {
    return this.types;
  }

  consultertype(id: number): type {
    return this.types.find((type) => type.idType == id)!;
  }

  ajouterType(t: type) {
    const newId = Math.max(...this.types.map((type) => type.idType), 0) + 1;
    t.idType = newId;
    this.types.push(t);
  }

  updateType(t: type) {
    const index = this.types.findIndex((type) => type.idType === t.idType);
    if (index > -1) {
      this.types[index] = t;
    }
  }

  rechercherParType(IdType: number): voyage[] {
    this.voyagesRecherche = [];
    this.voyages.forEach((cur, index) => {
      if (cur.type && cur.type.idType === IdType) {
        console.log('cur' + cur);
        this.voyagesRecherche.push(cur);
      }
    });
    return this.voyagesRecherche;
  }

  rechercherParDestination(destination: string): voyage[] {
    this.voyagesRecherche = [];
    this.voyages.forEach((cur, index) => {
      if (cur.destination && cur.destination === destination) {
        this.voyagesRecherche.push(cur);
      }
    });
    return this.voyagesRecherche;
  }

  listeDestinations(): string[] {
    return [
      ...new Set(this.voyages.map((v) => v.destination).filter((d) => d !== undefined)),
    ] as string[];
  }
}
