import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioDataService } from '../../shared/services/portfolio-data.service';

@Component({
  selector: 'app-profile-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile-hero.component.html',
  styleUrl: './profile-hero.component.css',
})
export class ProfileHeroComponent implements OnInit {
  profileName = '';
  profileTitle = '';
  profileDescription = '';
  profileImage = 'iam.jpeg';

  constructor(private portfolioDataService: PortfolioDataService) {}

  ngOnInit(): void {
    this.profileName = this.portfolioDataService.getProfileName();
    this.profileTitle = this.portfolioDataService.getProfileTitle();
    this.profileDescription = this.portfolioDataService.getProfileDescription();
  }
}
