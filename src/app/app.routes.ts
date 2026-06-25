import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Item } from './item/item';
import { ListaUsuario } from './lista-usuario/lista-usuario';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: Home },
    { path: 'item/:id', component: Item },
    { path: 'listaUsuario/:id', component: ListaUsuario },
];
