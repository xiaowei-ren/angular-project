import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Header} from './components/header/header';
import {Footer} from './components/footer/footer';
import {CarbonFootprint} from './components/carbon-footprint/carbon-footprint';
import {CarbonFootprintResult} from './components/carbon-footprint-result/carbon-footprint-result';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, CarbonFootprint, CarbonFootprintResult],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('calcul-empreinte-carbone');
}
