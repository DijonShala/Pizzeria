import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PizzaService } from '../../../core/services/pizza.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Pizza } from '../../../shared/classes/pizza';

@Component({
  selector: 'app-update-pizza',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './update-pizza.component.html',
  styleUrl: './update-pizza.component.css',
})
export class UpdatePizzaComponent implements OnInit {
  pizzaForm!: ReturnType<FormBuilder['group']>;
  pizzaId!: number;
  loading = true;
  error = '';

  constructor(
    private readonly fb: FormBuilder,
    private readonly api: PizzaService,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    this.pizzaForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      price: [null, Validators.required],
    });

    this.pizzaId = Number(this.route.snapshot.paramMap.get('id'));

    this.api.getPizzaById(this.pizzaId).subscribe({
      next: (pizza) => {
        this.pizzaForm.patchValue(pizza);
        this.loading = false;
      },
      error: () => {
        this.error = 'Pizza not found';
        this.loading = false;
      },
    });
  }

  updatePizza(): void {
    if (this.pizzaForm.invalid) {
      this.pizzaForm.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.api.updatePizza(this.pizzaId, this.pizzaForm.value).subscribe({
      next: () => this.router.navigate(['/pizzas', this.pizzaId]),
      error: (err) => (this.error = err.message),
    });
  }
}
