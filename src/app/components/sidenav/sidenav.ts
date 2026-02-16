import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { PanelMenu } from 'primeng/panelmenu';
import { Button } from 'primeng/button';

@Component({
    selector: 'app-sidenav',
    standalone: true,
    imports: [CommonModule, RouterModule, PanelMenu, Button],
    templateUrl: './sidenav.html',
    styles: [`
    :host {
        display: flex;
        flex-direction: column;
        height: 100vh;
        width: 18rem;
        background-color: var(--surface-overlay);
        border-right: 1px solid var(--surface-border);
        position: fixed;
        top: 0;
        left: 0;
        z-index: 1000;
    }
  `]
})
export class SideNav implements OnInit {
    items: MenuItem[] | undefined;

    constructor(private router: Router) { }

    ngOnInit() {
        this.items = [
            {
                label: 'Dashboard',
                icon: 'pi pi-home',
                routerLink: '/dashboard',
                routerLinkActiveOptions: { exact: true }
            },
            {
                label: 'User Management',
                icon: 'pi pi-users',
                routerLink: '/user-management',
                routerLinkActiveOptions: { exact: true }
            },
            {
                label: 'Account Management',
                icon: 'pi pi-wallet',
                routerLink: '/account-management',
                items: [
                    {
                        label: 'Profile',
                        icon: 'pi pi-user',
                        routerLink: '/account-management/profile'
                    },
                    {
                        label: 'Billing',
                        icon: 'pi pi-credit-card',
                        routerLink: '/account-management/billing'
                    }
                ]
            },
            {
                label: 'Settings',
                icon: 'pi pi-cog',
                routerLink: '/settings'
            }
        ];
    }

    logout() {
        this.router.navigate(['/login']);
    }
}
