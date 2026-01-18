import { Component, OnInit, inject, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioDataService } from '../../shared/services/portfolio-data.service';
import { ThemeService } from '../../shared/services/theme.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent implements OnInit {
  profileName = '';
  mobileMenuOpen = false;
  currentTheme: string = 'auto';
  isScrolled = false;

  @ViewChild('header') headerElement?: ElementRef;

  private portfolioDataService = inject(PortfolioDataService);
  private theme = inject(ThemeService);

  ngOnInit(): void {
    this.profileName = this.portfolioDataService.getProfileName();
    this.currentTheme = this.theme.getCurrentTheme();
  }

  toggleMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  changeTheme(theme: 'light' | 'dark' | 'auto'): void {
    this.theme.setTheme(theme);
    this.currentTheme = theme;
    console.log('THIS IS YOUR MODE', this.currentTheme);
  }
}
