import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Burgers } from './pages/burgers/burgers';
import { BurgerDetails } from './pages/burger-details/burger-details';

export const routes: Routes = [
    {
        path: '',
        component: Home,
    },
    {
        path: 'burgers',
        component: Burgers,
    },
    {
        path: 'burgers/:id',
        component: BurgerDetails,
    },
];
