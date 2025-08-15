import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { CharacterListComponent } from './components/character-list/character-list.component';
import { CharacterDetailComponent } from './components/character-detail/character-detail.component';
import { SwapiService } from './services/swapi.service';

@NgModule({
  declarations: [AppComponent, CharacterListComponent, CharacterDetailComponent],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    RouterModule.forRoot([
      { path: '', component: CharacterListComponent },
      { path: 'characters/:id', component: CharacterDetailComponent }
    ])
  ],
  providers: [SwapiService],
  bootstrap: [AppComponent]
})
export class AppModule { }
