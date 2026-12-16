import { packOptions, powderOptions } from '../../product-options';
import { DOCUMENT } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { campaignSource, rememberCampaign } from '../../campaign-source';
import { ActivatedRoute } from '@angular/router';

@Component({selector:'app-contact', templateUrl:'./contact.component.html'})
export class ContactComponent {
  kind: string;
  readonly hindi: boolean;
  readonly country: string;
  readonly source: string;
  readonly whatsapp: string;
  readonly packOptions = packOptions;
  readonly powderOptions = powderOptions;
  readonly pack: string;
  readonly powder: string;
  selectedPack: string;
  readonly singlePack: boolean;

  constructor(route: ActivatedRoute, @Inject(DOCUMENT) document: Document) {
    this.hindi = route.snapshot.data['lang'] === 'hi';
    const query = route.snapshot.queryParamMap;
    const kind = query.get('type') ?? '';
    this.kind = ['order', 'question', 'bulk', 'other'].includes(kind) ? kind : 'question';
    this.pack = packOptions.find(option => option.value === query.get('pack'))?.value || '';
    this.selectedPack = this.pack;
    this.singlePack = this.kind === 'order' && !!this.pack && this.pack !== 'loose' && query.get('single') === '1';
    this.powder = powderOptions.find(option => option.value === query.get('powder'))?.value || '';
    this.country = query.get('country')?.trim().slice(0,80) || '';
    this.source = rememberCampaign(document, campaignSource(query));
    this.whatsapp = 'https://wa.me/919928937111?text=' + encodeURIComponent(
      this.hindi ? 'नमस्ते, मुझे श्री देव इंडस्ट्रीज़ से उत्पाद की जानकारी चाहिए। क्या आप मेरी जगह के लिए उपलब्धता बता सकते हैं?' :
      'Hello Shree Dev Industries, I would like to enquire about Jeevan Jyoti Shining Powder. Can you confirm availability for my location?'
    );
  }
}
