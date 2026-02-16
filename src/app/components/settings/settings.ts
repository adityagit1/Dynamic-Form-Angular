import { Component } from '@angular/core';

@Component({
    selector: 'app-settings',
    standalone: true,
    template: `
    <div class="card">
        <h2>Settings</h2>
        <p>Application settings.</p>
    </div>
  `,
    imports: []
})
export class Settings { }
