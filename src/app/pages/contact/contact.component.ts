import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({selector:'app-contact', templateUrl:'./contact.component.html'})
export class ContactComponent {
  readonly kind: string;
  readonly country: string;
  readonly source: string;
  readonly whatsapp: string;

  constructor(route: ActivatedRoute) {
    const query = route.snapshot.queryParamMap;
    const kind = query.get('type') ?? '';
    this.kind = ['order', 'bulk', 'dealer', 'question'].includes(kind) ? kind : 'question';
    this.country = query.get('country') === 'Nepal' ? 'Nepal' : 'India';
    this.source = ['utm_source', 'utm_medium', 'utm_campaign'].map(name => query.get(name)).filter(Boolean).join(' / ').slice(0, 120);
    this.whatsapp = 'https://wa.me/919928937111?text=' + encodeURIComponent(
      'Hello Shree Dev Industries, I would like to enquire about Jeevan Jyoti Shining Powder. My delivery country is ' + this.country + '.'
    );
  }
}
