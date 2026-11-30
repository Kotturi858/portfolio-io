import { RouterLink } from '@angular/router';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatTooltipModule } from '@angular/material/tooltip';
import {
  flipOnEnterAnimation,
  slideInLeftOnEnterAnimation,
  swingOnEnterAnimation,
} from 'angular-animations';
import { DpsvgComponent } from './dpsvg/dpsvg.component';
@Component({
  selector: 'app-home',
  imports: [RouterLink, MatTooltipModule, MatCardModule, DpsvgComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  animations: [
    swingOnEnterAnimation(),
    flipOnEnterAnimation(),
    slideInLeftOnEnterAnimation(),
  ],
})
export class HomeComponent {

  redirect(url: string) {
    window.open(url, '_blank');
  }
}

