import { Component, OnInit } from '@angular/core';
import { voyage } from '../model/voyage.model';
import { ActivatedRoute, Router } from '@angular/router';
import { VoyagesService } from '../service/voyage.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { type } from '../model/type.model';

@Component({
  selector: 'app-update-voyage',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-voyage.html',
  styles: ``,
})
export class UpdateVoyage implements OnInit {
  currentvoyage = new voyage();

  types!: type[];
  updatedTypeId!: number;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private voyageService: VoyagesService
  ) {}

  ngOnInit(): void {
    this.types = this.voyageService.listetype();
    this.currentvoyage = this.voyageService.consultervoyage(
      this.activatedRoute.snapshot.params['id']
    );
    this.updatedTypeId = this.currentvoyage.type?.idType!;
  }

  updatevoyage() {
    this.currentvoyage.type = this.voyageService.consultertype(this.updatedTypeId);
    this.voyageService.updatevoyage(this.currentvoyage);

    // Get the return URL from query params, default to voyages list
    const returnUrl = this.activatedRoute.snapshot.queryParams['returnUrl'] || '/voyages';
    this.router.navigate([returnUrl]);
  }
}
