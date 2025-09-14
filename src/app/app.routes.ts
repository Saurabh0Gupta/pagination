import { Routes } from '@angular/router';

export const routes: Routes = [
    {path: '', redirectTo: 'products', pathMatch: 'full' },
    {path: 'products', loadComponent: () => import('./modules/list-product/list-product.component').then(m => m.ListProductComponent) }
];