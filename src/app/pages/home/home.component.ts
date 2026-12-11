import { ActivatedRoute } from '@angular/router';
import { Component } from '@angular/core';
import { packOptions } from '../../product-options';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
})
export class HomeComponent {
  readonly packOptions = packOptions;
  readonly hindi = this.route.snapshot.data['content']?.lang === 'hi';

  constructor(private readonly route: ActivatedRoute) {}
}
