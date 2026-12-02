import { Routes } from '@angular/router';
import {Dashboard} from './components/dashboard/dashboard';
import {Checkout} from './components/checkout/checkout';
import {Subscription} from './components/subscription/subscription';
import {About} from './components/about/about';
import {ImpressumAndContacts} from './components/impressum-and-contacts/impressum-and-contacts';
import {Licence} from './components/licence/licence';
import {DataProtection} from './components/data-protection/data-protection';
import {Copyright} from './components/copyright/copyright';
import {Accessibility} from './components/accessibility/accessibility';

export const routes: Routes = [

  { path: '', component: Dashboard },

  { path: 'subscription', component: Subscription },
  { path: 'checkout', component: Checkout },
  { path: 'about', component: About },

  { path: 'contacts', component: ImpressumAndContacts },
  { path: 'impressum', component: ImpressumAndContacts },
  { path: 'accessibility', component: Accessibility },
  { path: 'copyright', component: Copyright },
  { path: 'data-protection', component: DataProtection },
  { path: 'licence', component: Licence },

  { path: '**', redirectTo: '' }

];
