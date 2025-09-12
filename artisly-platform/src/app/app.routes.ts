import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { ProductListPage } from './pages/product/product-list/product-list.page';
import { ProductFormPage } from './pages/product/product-form/product-form.page';
import { ProductDetailsPage } from './pages/product/product-details/product-details.page';

export const routes: Routes = [
  // Dashboard
  { path: 'dashboard', component: DashboardComponent },

  // Products
  {
    path: '',
    loadComponent: () =>
      import('./pages/product/product-list/product-list.page')
        .then(m => m.ProductListPage)
  },
  // {
  //   path: 'products/new',
  //   loadComponent: () =>
  //     import('./pages/product/product-form/product-form.page')
  //       .then(m => m.ProductFormPage)
  // },
  {
    path: 'products/:id',
    loadComponent: () =>
      import('./pages/product/product-details/product-details.page')
        .then(m => m.ProductDetailsPage)
  },

  // { path: '', component: ProductListPage },
  // { path: 'products/new', component: ProductFormPage },
  // { path: 'products/:id', component: ProductDetailsPage },

  // Sellers
  {
    path: 'sellers',
    children: [
      {
        path: 'list',
        loadComponent: () =>
          import('./pages/seller-dashboard/seller-list/seller-list.page')
            .then(m => m.SellerListPage)
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./pages/seller-dashboard/seller-register/seller-register.page')
            .then(m => m.SellerRegisterPage)
      },
      {
        path: ':sellerId/dashboard',
        loadComponent: () =>
          import('./pages/seller-dashboard/seller-dashboard.page')
            .then(m => m.SellerDashboardPage),
        children: [
          {
            path: 'products',
            children: [
              { path: '', loadComponent: () => import('./pages/product/product-list/product-list.page').then(m => m.ProductListPage) },
              { path: 'new', loadComponent: () => import('./pages/product/product-form/product-form.page').then(m => m.ProductFormPage) },
              { path: ':productId/edit', loadComponent: () => import('./pages/product/product-form/product-form.page').then(m => m.ProductFormPage) },
              { path: ':productId', loadComponent: () => import('./pages/product/product-details/product-details.page').then(m => m.ProductDetailsPage) }
            ]
          }
        ]
      }
    ]
  },

  // Wildcard
  { path: '**', redirectTo: '' }
];
