import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PizzaService } from '../../../core/services/pizza.service';
import { Pizza } from '../../../shared/classes/pizza';
import { AuthenticationService } from '../../../core/services/authentication.service';

@Component({
  selector: 'app-pizza-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './pizza-details.component.html',
  styleUrl: './pizza-details.component.css',
})
export class PizzaDetailsComponent implements OnInit {
  pizza!: Pizza;
  isLogged = false;
  src: any;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly api: PizzaService,
    private readonly authService: AuthenticationService,
  ) {}

  ngOnInit(): void {
    this.isLogged = this.authService.isLoggedIn();

    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.getPizzaById(id).subscribe({
      next: (res) => (this.pizza = res),
      error: (err) => console.error(err),
    });
  }

  deletePizza(): void {
    if (!this.pizza) return;
    if (confirm(`Are you sure you want to delete "${this.pizza.name}"?`)) {
      this.api.deletePizza(this.pizza.id).subscribe({
        next: () => this.router.navigate(['/pizzas']),
        error: (err) => console.error(err),
      });
    }
  }
}
