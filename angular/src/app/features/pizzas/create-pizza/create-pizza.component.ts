import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PizzaService } from '../../../core/services/pizza.service';
import { Pizza } from '../../../shared/classes/pizza';

@Component({
  selector: 'app-create-pizza',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-pizza.component.html',
  styleUrl: './create-pizza.component.css',
})
export class CreatePizzaComponent {
  pizzaForm = null as any;
  loading = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private readonly fb: FormBuilder,
    private readonly api: PizzaService,
  ) {
    this.pizzaForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      price: [null, Validators.required],
    });
  }

  createPizza(): void {
    if (this.pizzaForm.invalid) {
      this.pizzaForm.markAllAsTouched();
      return;
    }
    this.loading = true;
    const formValue = this.pizzaForm.value;

    const newPizza: Partial<Pizza> = {
      name: formValue['name']!,
      description: formValue['description'] || null,
      price: formValue['price']!,
    };

    this.api.createPizza(newPizza).subscribe({
      next: (pizza) => {
        this.successMessage = `Pizza "${pizza.name}" created successfully!`;
        this.errorMessage = '';
        this.pizzaForm.reset();
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = err.message;
        this.successMessage = '';
        this.loading = false;
      },
    });
  }
}
