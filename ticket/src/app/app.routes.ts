import { Routes } from '@angular/router';
import { Search } from './search/search';
import { Booking } from './booking/booking';
import { Homepage } from './homepage/homepage';

export const routes: Routes = [

    {path: '', redirectTo: 'homepage', pathMatch: 'full'},
    {path: 'homepage', component: Homepage},
    {path: 'search', component: Search},
    {path:'booking', component:Booking}
];

