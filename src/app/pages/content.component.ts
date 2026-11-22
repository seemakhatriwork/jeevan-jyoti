import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

export interface Content {
  heading: string;
  seoTitle?: string;
  description: string;
  details?: string[];
  action?: [string, string];
  image?: boolean;
  sections?: { heading: string; text: string }[];
  links?: [label: string, href: string][];
  video?: { file: string; poster: string };
}

@Component({
  selector: 'app-content',
  template: `<section class="wrap inside section" [class.product-grid]="page.image">
    <div><p class="label">Jeevan Jyoti Shining Powder</p><h1>{{page.heading}}</h1>
    <p class="intro">{{page.description}}</p><p *ngFor="let detail of page.details">{{detail}}</p>
    <video *ngIf="page.video as video" class="watch-film" controls playsinline preload="none"
      [poster]="video.poster" [attr.aria-label]="page.heading" width="1280" height="720">
      <source [src]="video.file" type="video/mp4">
      <a [href]="video.file">Open the video</a>
    </video>
    <div class="guide-step" *ngFor="let section of page.sections">
      <h2>{{section.heading}}</h2><p>{{section.text}}</p>
    </div>
    <ul *ngIf="page.links" class="guide-links">
      <li *ngFor="let link of page.links"><a class="text-link" [href]="link[1]">{{link[0]}}</a></li>
    </ul>
    <a *ngIf="page.action as action" class="button" [href]="action[1]">{{action[0]}}</a></div>
    <div *ngIf="page.image" class="product-frame"><img src="/assets/images/pouch-hero.png" width="446" height="510" alt="Jeevan Jyoti Shining Powder pouch"></div>
  </section>`
})
export class ContentComponent {
  readonly page = this.route.snapshot.data['content'] as Content;
  constructor(private readonly route: ActivatedRoute) {}
}
