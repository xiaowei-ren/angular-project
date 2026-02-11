import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {DecimalPipe, NgClass, NgStyle} from '@angular/common';

@Component({
  selector: 'app-carbon-footprint-form',
  imports: [
    FormsModule,
    NgClass,
    DecimalPipe,
    NgStyle
  ],
  templateUrl: './carbon-footprint-form.html',
  styleUrl: './carbon-footprint-form.scss',
})
export class CarbonFootprintForm {

}
