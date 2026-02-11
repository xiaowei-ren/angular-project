import { Component } from '@angular/core';
import {CarbonFootprint} from '../carbon-footprint/carbon-footprint';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-footer',
  imports: [
    DatePipe
  ],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  data: Date = new Date();
}
