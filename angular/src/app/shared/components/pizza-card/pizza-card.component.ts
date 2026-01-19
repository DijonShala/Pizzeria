import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Pizza } from '../../classes/pizza';

@Component({
  selector: 'app-pizza-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './pizza-card.component.html',
  styleUrl: './pizza-card.component.css',
})
export class PizzaCardComponent {
  @Input() pizza!: Pizza;
  src: any;
}
