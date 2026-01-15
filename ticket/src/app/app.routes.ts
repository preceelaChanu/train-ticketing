import { Routes } from '@angular/router';
import { Search } from './search/search';
import { Booking } from './booking/booking';
import { Homepage } from './homepage/homepage';
import { SearchLanding } from './search-landing/search-landing';

export const routes: Routes = [

    {path: '', redirectTo: 'homepage', pathMatch: 'full'},
    {path: 'homepage', component: Homepage},
    {path: 'search', component: Search},
    {path: 'search-results', component: SearchLanding},
    {path:'booking', component:Booking}
];

