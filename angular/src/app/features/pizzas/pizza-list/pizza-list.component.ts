import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PizzaService } from '../../../core/services/pizza.service';
import { Pizza } from '../../../shared/classes/pizza';
import { PizzaCardComponent } from '../../../shared/components/pizza-card/pizza-card.component';

@Component({
  selector: 'app-pizza-list',
  standalone: true,
  imports: [CommonModule, PizzaCardComponent],
  templateUrl: './pizza-list.component.html',
  styleUrl: './pizza-list.component.css',
})
export class PizzaListComponent implements OnInit {
  pizzas: Pizza[] = [];
  loading = true;
  error = '';

  constructor(private readonly api: PizzaService) {}

  ngOnInit(): void {
    this.api.getPizzas().subscribe({
      next: (res) => {
        this.pizzas = res;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message;
        this.loading = false;
      },
    });
  }
}
