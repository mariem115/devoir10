
import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VoyagesService } from '../service/voyage.service';
import { RouterLink } from '@angular/router';
import { voyage } from '../model/voyage.model';


@Component({
  selector: 'app-voyages',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './voyages.html', 
  styleUrls: ['./voyages.css']
})
export class VoyagesComponent implements OnInit{
  voyages: voyage[];
constructor(private VoyageService: VoyagesService ) {
    this.voyages = VoyageService.listevoyage();
  }


  /*constructor() {
this.voyages = [
{idvoyage : 1, destination : "Paris,France", prix : 3000, dateDepart : new Date("12/25/2023"), dateRetour : new Date("01/05/2024")},
{idvoyage : 2, destination : "Tokyo,Japon", prix : 4500, dateDepart : new Date("03/10/2024"), dateRetour : new Date("03/20/2024")},
{idvoyage : 3, destination : "New York,USA", prix : 3500, dateDepart : new Date("06/15/2024"), dateRetour : new Date("06/25/2024")},
{idvoyage : 4, destination : "Sydney,Australie", prix : 5000, dateDepart : new Date("09/05/2024"), dateRetour : new Date("09/15/2024")},
{idvoyage : 5, destination : "Rome,Italie", prix : 3200, dateDepart : new Date("11/20/2024"), dateRetour : new Date("11/30/2024")}
 ];
 }*/

  ngOnInit(): void {
  }

  supprimervoyage(v: voyage)
   {
    let conf = confirm("Etes-vous sûr ?");
     if (conf)
       this.VoyageService.supprimervoyage(v);
   }



}
