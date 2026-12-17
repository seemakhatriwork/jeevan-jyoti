import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-comparison',
  template: `
    <p>{{ hi ? 'यह तुलना जीवन ज्योति के निर्माता श्री देव इंडस्ट्रीज़, ब्यावर, राजस्थान ने तैयार की है। दोनों अलग-अलग ब्रांड हैं। यहाँ केवल जीवन ज्योति के ऑर्डर की जानकारी मिलती है।' :
      'Shree Dev Industries in Beawar, Rajasthan makes Jeevan Jyoti and publishes this comparison. The brands are separate. We handle enquiries for Jeevan Jyoti only.' }}</p>
    <div class="panel">
      <h2>{{ hi ? 'प्रति 100 ग्राम कितना खर्च होगा?' : 'What does 100 g cost?' }}</h2>
      <p>{{ hi ? 'हर ब्रांड का पैक चुनें और डिलीवरी सहित एक पैक की कीमत भरें।' :
        'Choose one pack for each brand and enter the price you were quoted for one pack, including delivery.' }}</p>
      <div class="choices">
        <fieldset *ngFor="let brand of brands">
          <legend>{{ hi ? brand.hindi : brand.name }}</legend>
          <p>{{ brand.sizes.join(' / ') }} {{ hi ? 'ग्राम' : 'grams' }}</p>
          <label>{{ hi ? 'पैक का वज़न' : 'Pack weight' }}
            <select #weight (change)="price.value = ''; brand.cost = 0">
              <option *ngFor="let grams of brand.sizes" [value]="grams" [attr.selected]="grams === 200 ? '' : null">{{ grams === 1000 ? (hi ? '1 किलो' : '1 kg') : grams + (hi ? ' ग्राम' : ' g') }}</option>
            </select>
          </label>
          <label>{{ hi ? 'एक पैक का दाम (₹)' : 'Delivered price (₹)' }}
            <input #price type="number" inputmode="decimal" min="0.01" step="0.01"
              (input)="brand.cost = price.validity.valid && price.valueAsNumber > 0 ? price.valueAsNumber * 100 / +weight.value : 0">
          </label>
          <output aria-live="polite">{{ brand.cost ? ('₹' + (brand.cost | number:'1.2-2') + (hi ? ' प्रति 100 ग्राम' : ' per 100 g')) : (hi ? 'दाम भरें' : 'Enter a price') }}</output>
        </fieldset>
      </div>
      <p><a href="https://www.pitambari.com/shop/product/pitambari-shining-powder/">{{ hi ? 'पीतांबरी की आधिकारिक पैक सूची' : 'Pitambari’s official pack list' }}</a>
        {{ hi ? '(17 दिसंबर 2026 को देखी गई)।' : '(checked 17 December 2026).' }}
        <a [href]="hi ? '/hi#packing' : '/#packing'">{{ hi ? 'जीवन ज्योति के पैक देखें' : 'See Jeevan Jyoti packs' }}</a>
      </p>
    </div>`,
  styles: [`
    .panel {max-width:52rem; margin:2rem 0;}
    .choices {display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,17rem),1fr)); gap:1.25rem;}
    fieldset {min-width:0; padding:1rem; margin:0; border:1px solid var(--line);}
    legend, output {font-weight:700; color:var(--red);}
    fieldset p {margin:0 0 1rem; color:var(--muted);}
    label, output {display:block; margin-top:.65rem;}
  `]
})
export class ComparisonComponent {
  @Input() hi = false;
  readonly brands = [
    {name:'Jeevan Jyoti', hindi:'जीवन ज्योति', sizes:[30,50,100,150,200,1000], cost:0},
    {name:'Pitambari', hindi:'पीतांबरी', sizes:[150,200,500,1000], cost:0}
  ];
}
