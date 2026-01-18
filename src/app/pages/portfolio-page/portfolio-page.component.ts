import { Component } from '@angular/core';
import { HeaderComponent } from '../../components/header/header.component';
import { ProfileHeroComponent } from '../../components/profile-hero/profile-hero.component';
import { ProjectsSectionComponent } from '../../components/projects-section/projects-section.component';
import { SkillsSectionComponent } from '../../components/skills-section/skills-section.component';
import { ExperienceSectionComponent } from '../../components/experience-section/experience-section.component';
import { EducationSectionComponent } from '../../components/education-section/education-section.component';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-portfolio-page',
  standalone: true,
  imports: [
    HeaderComponent,
    ProfileHeroComponent,
    ProjectsSectionComponent,
    SkillsSectionComponent,
    ExperienceSectionComponent,
    EducationSectionComponent,
    FooterComponent
  ],
  templateUrl: './portfolio-page.component.html',
  styleUrl: './portfolio-page.component.css'
})
export class PortfolioPageComponent {}
