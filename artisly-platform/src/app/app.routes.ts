import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { ProductListPage } from './pages/product/product-list/product-list.page';
import { ProductFormPage } from './pages/product/product-form/product-form.page';
import { ProductDetailsPage } from './pages/product/product-details/product-details.page';

export const routes: Routes = [
  { path: 'dashboard', component: DashboardComponent },
  // { path: '', redirectTo: 'articles', pathMatch: 'full' },
  // { path: 'articles', component: ArticleComponent },
  // { path: 'articles/:id', component: ArticleComponent },
  // { path: 'quiz', component: QuizComponent },
  { path: '', component: ProductListPage },
  { path: 'new', component: ProductFormPage },
  { path: ':id', component: ProductDetailsPage },


  // { path: 'article', component: ArticleComponent },
  // { path: '', redirectTo: '/articles', pathMatch: 'full' },
  // { path: '**', redirectTo: '/articles' },

  // { path: '', redirectTo: '/dashboard', pathMatch: 'full' }
];