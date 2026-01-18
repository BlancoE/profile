import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioDataService } from '../../shared/services/portfolio-data.service';
import { SocialLink } from '../../shared/models';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent implements OnInit {
  profileName = '';
  socialLinks: SocialLink[] = [];
  currentYear = new Date().getFullYear();

  constructor(private portfolioDataService: PortfolioDataService) {}

  ngOnInit(): void {
    this.profileName = this.portfolioDataService.getProfileName();
    this.socialLinks = this.portfolioDataService.getSocialLinks();
  }
}
