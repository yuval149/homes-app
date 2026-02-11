import { Routes } from '@angular/router';
import { Home } from "./home/home";
import { Details } from "./details/details";
import { Square } from './square/square';

export const routes: Routes = [
    {
        path: '',
        component: Home,
        title: 'Home Page'
    },
    {
        path: 'details/:id',
        component: Details,
        title: 'Details Page'
    },
    {
        path: 'square',
        component: Square,
        title: 'Square Page'
    }

];
