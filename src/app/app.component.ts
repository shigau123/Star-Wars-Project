import { Component } from '@angular/core';
@Component({
  selector: 'app-root',
  template: `
    <div class="header-bar">
      <div class="header-title">STAR WARS</div>
      <div class="header-sub">THE SWAPI PROJECT</div>
    </div>
    <div class="app-container">
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent { }
