import { Routes } from '@angular/router';
import { DashboradComponent } from './dashborad/dashborad.component';
import { UserComponent } from './user/user.component';

export const routes: Routes = [
    { path: 'dashboard', component: DashboradComponent },
    { path: 'user', component: UserComponent },
];
