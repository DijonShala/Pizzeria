import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

// Auth
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';

// Pizzas
import { PizzaListComponent } from './features/pizzas/pizza-list/pizza-list.component';
import { PizzaDetailsComponent } from './features/pizzas/pizza-details/pizza-details.component';
import { CreatePizzaComponent } from './features/pizzas/create-pizza/create-pizza.component';
import { UpdatePizzaComponent } from './features/pizzas/update-pizza/update-pizza.component';

export const routes: Routes = [
  { path: '', redirectTo: 'pizzas', pathMatch: 'full' },

  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'register',
    component: RegisterComponent,
  },

  {
    path: 'pizzas',
    component: PizzaListComponent,
  },

  {
    path: 'create-pizza',
    component: CreatePizzaComponent,
    canActivate: [authGuard],
  },

  {
    path: 'pizzas/:id/edit',
    component: UpdatePizzaComponent,
    canActivate: [authGuard],
  },

  {
    path: 'pizzas/:id',
    component: PizzaDetailsComponent,
  },

  { path: '**', redirectTo: 'pizzas' },
];
