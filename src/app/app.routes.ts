import { Routes } from '@angular/router';
import {Dashboard} from './components/dashboard/dashboard';
import {Checkout} from './components/checkout/checkout';
import {Subscription} from './components/subscription/subscription';
import {About} from './components/about/about';
import {Contacts} from './components/contacts/contacts';

export const routes: Routes = [

  { path: '', component: Dashboard },

  { path: 'subscription', component: Subscription },
  { path: 'checkout', component: Checkout },

  { path: 'about', component: About },
  { path: 'contacts', component: Contacts },

  { path: '**', redirectTo: '' }

];
