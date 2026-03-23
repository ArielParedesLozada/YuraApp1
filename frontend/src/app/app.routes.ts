import { Routes } from '@angular/router';
import { ExperiencesPage } from './features/experiencias/pages/experiences-page/experiences-page';
import { ContactPage } from './features/chat-ia/pages/contact-page/contact-page';

export const routes: Routes = [
    { path: '', redirectTo: 'experiencias', pathMatch: 'full' },
    { path: 'experiencias', component: ExperiencesPage },
    { path: 'contacto', component: ContactPage },
];
