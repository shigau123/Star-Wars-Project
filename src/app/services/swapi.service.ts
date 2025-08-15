import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable()
export class SwapiService {
  base = 'https://swapi.py4e.com/api';
  people: any[] = [];
  films: any[] = [];
  species: any[] = [];
  vehicles: any[] = [];
  starships: any[] = [];
  loaded = false;
  private nameCache = new Map<string,string>();

  constructor(private http: HttpClient) {}

  async loadAllData() {
    if (this.loaded) return;
    const [peopleData, filmsData, speciesData, vehiclesData, starshipsData] = await Promise.all([
      this.loadAllPages(`${this.base}/people/`),
      this.http.get<any>(`${this.base}/films/`).toPromise(),
      this.loadAllPages(`${this.base}/species/`),
      this.loadAllPages(`${this.base}/vehicles/`),
      this.loadAllPages(`${this.base}/starships/`)
    ]);
    this.people = peopleData;
    this.films = filmsData.results;
    this.species = speciesData;
    this.vehicles = vehiclesData;
    this.starships = starshipsData;

    for (const p of this.people) {
      p.speciesNames = await Promise.all((p.species || []).map((url: string) => this.fetchName(url)));
      p.filmTitles = await Promise.all((p.films || []).map((url: string) => this.fetchFilmTitle(url)));
      p.vehicleNames = await Promise.all((p.vehicles || []).map((url: string) => this.fetchName(url)));
      p.starshipNames = await Promise.all((p.starships || []).map((url: string) => this.fetchName(url)));
    }
    this.loaded = true;
  }

  private async loadAllPages(url: string) {
    let results: any[] = [];
    let next: string | null = url;
    while (next) {
      const res: any = await this.http.get<any>(next).toPromise();
      results = results.concat(res.results || []);
      next = res.next;
    }
    return results;
  }

  private async fetchName(url: string) {
    if (!url) return '';
    if (this.nameCache.has(url)) return this.nameCache.get(url)!;
    const res: any = await this.http.get<any>(url).toPromise();
    const val = res.name || res.title || '';
    this.nameCache.set(url, val);
    return val;
  }

  private async fetchFilmTitle(url: string) {
    if (this.nameCache.has(url)) return this.nameCache.get(url)!;
    const res: any = await this.http.get<any>(url).toPromise();
    const val = res.title || '';
    this.nameCache.set(url, val);
    return val;
  }

  getIdFromUrl(url: string) {
    const m = /\/(\d+)\/?$/.exec(url);
    return m ? m[1] : null;
  }

  getPersonById(id: string) {
    return this.people.find(p => this.getIdFromUrl(p.url) === id);
  }
}
