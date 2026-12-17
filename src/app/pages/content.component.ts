import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

export interface Content {
  comparison?: boolean;
  heading: string;
  seoTitle?: string;
  lang?: string;
  description: string;
  details?: string[];
  action?: [string, string];
  sections?: { heading: string; text: string }[];
  links?: [label: string, href: string][];
}

@Component({
  selector: 'app-content',
  template: `<section class="wrap inside section" [attr.lang]="page.lang || null">
    <div><p class="label">Jeevan Jyoti Shining Powder</p><h1>{{page.heading}}</h1>
    <p class="intro">{{page.description}}</p><p *ngFor="let detail of page.details">{{detail}}</p>
    <app-comparison *ngIf="page.comparison" [hi]="page.lang === 'hi'"></app-comparison>
    <div class="guide-step" *ngFor="let section of page.sections">
      <h2>{{section.heading}}</h2><p>{{section.text}}</p>
    </div>
    <ul *ngIf="page.links" class="guide-links">
      <li *ngFor="let link of page.links"><a class="text-link" [href]="link[1]">{{link[0]}}</a></li>
    </ul>
    <a *ngIf="page.action as action" class="button" [href]="action[1]">{{action[0]}}</a></div>
  </section>`
})
export class ContentComponent {
  readonly page = this.route.snapshot.data['content'] as Content;
  constructor(private readonly route: ActivatedRoute) {}
}
