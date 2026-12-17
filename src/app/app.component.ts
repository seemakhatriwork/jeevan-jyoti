import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { campaignSource, rememberCampaign, searchReferral } from './campaign-source';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'jeevan-jyoti';

  get hindi(): boolean { return /^\/hi(?:[/?#]|$)/.test(this.router.url); }

  get languageLink(): string {
    const path = this.router.url.split(/[?#]/)[0].replace(/^\/hi(\/|$)/, '/');
    const paired = ['/contact','/pitambari-alternative'].includes(path) ? path : '';
    return this.hindi ? paired || '/' : '/hi' + paired;
  }


  constructor(private readonly router: Router, @Inject(DOCUMENT) document: Document, @Inject(PLATFORM_ID) platformId: object) {
    if (!isPlatformBrowser(platformId)) return;
    const search = document.defaultView?.location?.search;
    const source = campaignSource(new URLSearchParams(search)) || searchReferral(document.referrer);
    if (source) rememberCampaign(document, source);
  }
}
