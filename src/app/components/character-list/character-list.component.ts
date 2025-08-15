import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SwapiService } from '../../services/swapi.service';

@Component({
  selector: 'app-character-list',
  templateUrl: './character-list.component.html',
  styleUrls: ['./character-list.component.css']
})
export class CharacterListComponent implements OnInit {
  movies: any[] = [];
  speciesList: any[] = [];
  vehicles: any[] = [];
  starships: any[] = [];
  birthYears: string[] = [];

  selectedMovie = '';
  selectedSpecies = '';
  selectedVehicle = '';
  selectedStarship = '';
  selectedBirthYear = '';

  characters: any[] = [];
  filtered: any[] = [];
  loading = true;

  // pagination
  page = 1;
  pageSize = 6;
  totalPages = 1;
  paged: any[] = [];

  constructor(private swapi: SwapiService, private router: Router) {}

  async ngOnInit() {
    await this.swapi.loadAllData();
    this.movies = this.swapi.films;
    this.speciesList = this.swapi.species;
    this.vehicles = this.swapi.vehicles;
    this.starships = this.swapi.starships;
    this.characters = this.swapi.people;
    this.birthYears = Array.from(new Set(this.characters.map(c => c.birth_year))).filter(b => b && b !== 'unknown');
    this.loading = false;
    // initial show all on first page
    this.filtered = [...this.characters];
    this.updatePagination();
  }

  search() {
    this.page = 1;
    this.filtered = this.characters.filter(c => {
      if (this.selectedMovie && !c.filmTitles.includes(this.selectedMovie)) return false;
      if (this.selectedSpecies && !c.speciesNames.includes(this.selectedSpecies)) return false;
      if (this.selectedVehicle && !c.vehicleNames.includes(this.selectedVehicle)) return false;
      if (this.selectedStarship && !c.starshipNames.includes(this.selectedStarship)) return false;
      if (this.selectedBirthYear && c.birth_year !== this.selectedBirthYear) return false;
      return true;
    });
    this.updatePagination();
  }

  updatePagination() {
    this.totalPages = Math.max(1, Math.ceil(this.filtered.length / this.pageSize));
    if (this.page > this.totalPages) this.page = this.totalPages;
    const start = (this.page - 1) * this.pageSize;
    this.paged = this.filtered.slice(start, start + this.pageSize);
  }

  goToPage(n: number) {
    if (n < 1 || n > this.totalPages) return;
    this.page = n;
    this.updatePagination();
  }

  next() { if (this.page < this.totalPages) { this.page++; this.updatePagination(); } }
  prev() { if (this.page > 1) { this.page--; this.updatePagination(); } }

  openDetail(c: any) {
    this.router.navigate(['/characters', this.swapi.getIdFromUrl(c.url)]);
  }
}
