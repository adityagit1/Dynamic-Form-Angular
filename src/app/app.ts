import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { SideNav } from './components/sidenav/sidenav';
import { Subscription, filter } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, ButtonModule, SideNav],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, OnDestroy {
  protected readonly title = signal('dynamic-form-project');
  showSidebar = false;
  private routerSub: Subscription | undefined;

  constructor(private router: Router) { }

  ngOnInit() {
    this.checkSidebar(this.router.url);
    this.routerSub = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.checkSidebar(event.urlAfterRedirects || event.url);
    });
  }

  checkSidebar(url: string) {
    this.showSidebar = !(url.includes('/login') || url.includes('/signup'));
  }

  ngOnDestroy() {
    if (this.routerSub) this.routerSub.unsubscribe();
  }
}
