import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PagesRoutingModule } from './pages-routing.module';
import { ProductDetailsPage } from './product/product-details/product-details.page';
import { ProductFormPage } from './product/product-form/product-form.page';
import { ProductListPage } from './product/product-list/product-list.page';

@NgModule({
  declarations: [ProductDetailsPage, ProductFormPage, ProductListPage],
  imports: [
    CommonModule,
    PagesRoutingModule,
    
  ],
  // exports: [
  //   BlockTableComponent
  // ]
})
export class PagesModule { }
