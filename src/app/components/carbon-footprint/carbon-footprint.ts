import {Component, SimpleChanges} from '@angular/core';
import {CarbonFootprintResult} from '../carbon-footprint-result/carbon-footprint-result';
import {DecimalPipe, NgClass, NgStyle} from '@angular/common';
import CarbonFootprintComputeService from '../../services/carbon-footprint-compute.service';
import {CarbonFootprintForm} from '../carbon-footprint-form/carbon-footprint-form';

@Component({
  selector: 'app-carbon-footprint',
  imports: [
    CarbonFootprintForm,
    CarbonFootprintResult,
    DecimalPipe,
    NgClass,
    NgStyle
  ],
  templateUrl: './carbon-footprint.html',
  styleUrl: './carbon-footprint.scss',
})
export class CarbonFootprint {
  distanceKm : number = 150;
  consommationPour100Km : number = 10;
  public voyages : Array<any>;
  constructor(private carbonFootprintComputeService : CarbonFootprintComputeService) {
    this.voyages = this.carbonFootprintComputeService.getVoyages();
  }


  ajouter100km(){
    this.distanceKm += 10;
  }

  genererVoyages(){
    const distance = Math.floor(Math.random() * 1000) + 1;
    const consommation = Math.floor(Math.random() * 100) + 1;
    this.carbonFootprintComputeService.addVoyage({ distanceKm: distance, consommationPour100Km: consommation})
    this.voyages = this.carbonFootprintComputeService.getVoyages()
    this.calculerTotalEtMoyenne();
  }

  calculerTotalEtMoyenne() {
    let total = 0;
    let moyenne = 0;
    for (const voyage of this.voyages) {
      total += voyage.distanceKm;
      moyenne += voyage.consommationPour100Km;
    }
    this.distanceKm = total;
    this.consommationPour100Km = moyenne / this.voyages.length;
  }
}
