import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SwapiService } from '../../services/swapi.service';

@Component({
  selector: 'app-character-detail',
  templateUrl: './character-detail.component.html',
  styleUrls: ['./character-detail.component.css']
})
export class CharacterDetailComponent implements OnInit {
  person: any = null;
  loading = true;

  constructor(private route: ActivatedRoute, private swapi: SwapiService, public router: Router) { }

  async ngOnInit() {
    await this.swapi.loadAllData();
    const id = this.route.snapshot.paramMap.get('id');
    this.person = this.swapi.getPersonById(id!);
    this.loading = false;
  }

  goBack() { this.router.navigate(['']); }
}
