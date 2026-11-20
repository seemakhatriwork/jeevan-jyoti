import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

export interface Content {
  heading: string;
  description: string;
  details?: string[];
  action?: [string, string];
  image?: boolean;
}

@Component({
  selector: 'app-content',
  template: `<section class="wrap inside section" [class.product-grid]="page.image">
    <div><p class="label">Jeevan Jyoti Shining Powder</p><h1>{{page.heading}}</h1>
    <p class="intro">{{page.description}}</p><p *ngFor="let detail of page.details">{{detail}}</p>
    <a *ngIf="page.action as action" class="button" [href]="action[1]">{{action[0]}}</a></div>
    <div *ngIf="page.image" class="product-frame"><img src="/assets/images/pouch-hero.png" width="874" height="1000" alt="Jeevan Jyoti Shining Powder pouch"></div>
  </section>
  <figure *ngIf="page.image" class="wrap product-comparison"><img src="/assets/images/before-after.png" width="1536" height="1024" alt="Jeevan Jyoti brass vessel before-and-after illustration" loading="lazy"></figure>`
})
export class ContentComponent {
  readonly page = this.route.snapshot.data['content'] as Content;
  constructor(private readonly route: ActivatedRoute) {}
}
