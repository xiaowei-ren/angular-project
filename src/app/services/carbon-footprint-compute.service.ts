import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
class CarbonFootprintComputeService {
  voyages =[
    {distanceKm: 50, consommationPour100Km: 5 },
    {distanceKm: 150, consommationPour100Km: 6 },
    {distanceKm: 200, consommationPour100Km: 7 },
    {distanceKm: 350, consommationPour100Km: 8 },
    {distanceKm: 450, consommationPour100Km: 9 },
  ];

  constructor() {
  }

  getVoyages(): any[] {
    return this.voyages;
  }

}

export default CarbonFootprintComputeService
