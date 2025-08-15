import { Routes } from '@angular/router';
import { FullscreenMapPageComponent } from './pages/components/fullscreen-map-page/fullscreen-map-page.component';
import { MarkersPageComponent } from './pages/components/markers-page/markers-page.component';
import { HousesPageComponent } from './pages/components/houses-page/houses-page.component';

export const routes: Routes = [
    {
        path: 'fullscreen',
        component: FullscreenMapPageComponent,
        title: 'Fullscreen Map'
    },
    {
        path: 'markers',
        component: MarkersPageComponent,
        title: 'Markers'
    },
    {
        path: 'houses',
        component: HousesPageComponent,
        title: 'Properties available'
    },
    {
        path: '**',
        redirectTo: 'fullscreen',
    }
];
