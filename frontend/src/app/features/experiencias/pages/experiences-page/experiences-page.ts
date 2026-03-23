import { Component } from '@angular/core';
import { ExperienceCard } from '../../components/experience-card/experience-card';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-experiences-page',
  imports: [ExperienceCard, RouterLink],
  templateUrl: './experiences-page.html',
  styleUrl: './experiences-page.css',
})
export class ExperiencesPage {
  experiencias = [
    {
      texto: 'A veces siento mucha ansiedad y no sé cómo manejarla...',
      fecha: 'Hace 2 horas'
    },
    {
      texto: 'Me cuesta hablar con mi familia sobre lo que siento...',
      fecha: 'Ayer'
    }
  ];
}
