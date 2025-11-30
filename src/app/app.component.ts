import { Component, signal } from '@angular/core';
import { HeaderComponent } from './shared/components/header.component';

interface Experience {
  title: string;
  company: string;
  location: string;
  period: string;
  description: string;
}

interface Reference {
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
}

interface Blog {
  title: string;
  description: string;
}

@Component({
  selector: 'app-root',
  imports: [HeaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  experiences = signal<Experience[]>([
    {
      title: 'Lead Frontend Engineer',
      company: 'N26',
      location: 'Berlin',
      period: '2021 - 2025',
      description: 'Led a team of Angular developers in building and maintaining the customer onboarding experience. Introduced lazy loading strategies and SSR to improve app performance. Collaborated closely with Product and Design on accessibility and usability.'
    },
    {
      title: 'Senior Frontend Developer',
      company: 'Siemens Healthineers',
      location: 'Erlangen',
      period: '2017 - 2025',
      description: 'Worked on complex medical web applications using Angular and RxJS. Designed reusable UI components and implemented a company-wide design system to improve consistency and development speed.'
    },
    {
      title: 'Frontend Developer',
      company: 'Various Startups',
      location: 'Remote',
      period: '2013 - 2017',
      description: 'Built responsive web applications for fintech and e-commerce clients.'
    }
  ]);

  references = signal<Reference[]>([
    {
      name: 'Dr. Hanna Vogel',
      role: 'Engineering Manager',
      company: 'Siemens Healthineers',
      avatar: '👩‍💼',
      quote: 'Luca combines deep technical expertise with excellent communication skills. His contribution to our Angular migration and design system rollout was absolutely pivotal.'
    },
    {
      name: 'Jonas Pettersson',
      role: 'Product Manager',
      company: 'TechCorp',
      avatar: '👨‍💼',
      quote: 'Luca is the kind of developer every team dreams of: calm under pressure, solutions-focused, and deeply empathetic to both users and developers. A true team player.'
    }
  ]);

  blogs = signal<Blog[]>([
    {
      title: 'Advanced Angular Architecture',
      description: 'My guide to scalable Angular projects and patterns'
    },
    {
      title: 'GitHub Projects',
      description: 'Open-source work, side projects, and experiments'
    }
  ]);
}
