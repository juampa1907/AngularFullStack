import { Routes } from '@angular/router';
import { CustomerList } from './components/customer-list/customer-list';
import { CustomerAdd } from './components/customer-add/customer-add';

export const routes: Routes = [
    {path: 'customers', component: CustomerList},
    {path: 'customers/create', component: CustomerAdd},
    {path: '', redirectTo: 'customers', pathMatch: 'full' }
];
