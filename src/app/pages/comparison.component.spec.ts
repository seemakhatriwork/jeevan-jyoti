import { CommonModule } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { ComparisonComponent } from './comparison.component';

describe('Comparison price calculator', () => {
  for (const hi of [false, true]) {
    it('converts each price independently and clears stale prices in ' + (hi ? 'Hindi' : 'English'), () => {
      TestBed.configureTestingModule({imports:[CommonModule], declarations:[ComparisonComponent]});
      const fixture = TestBed.createComponent(ComparisonComponent);
      fixture.componentInstance.hi = hi;
      fixture.detectChanges();
      const root: HTMLElement = fixture.nativeElement;
      const weights = root.querySelectorAll('select');
      const prices = root.querySelectorAll('input');
      const outputs = root.querySelectorAll('output');
      expect(weights[0].value).toBe('200');
      weights[1].value = '1000';
      weights[1].dispatchEvent(new Event('change'));
      for (const input of Array.from(prices)) {
        input.value = '100';
        input.dispatchEvent(new Event('input'));
      }
      fixture.detectChanges();
      expect(outputs[0].textContent).toContain('₹50.00');
      expect(outputs[1].textContent).toContain('₹10.00');
      weights[0].value = '100';
      weights[0].dispatchEvent(new Event('change'));
      fixture.detectChanges();
      expect(prices[0].value).toBe('');
      expect(outputs[0].textContent).not.toContain('₹');
      expect(outputs[1].textContent).toContain('₹10.00');
    });
  }
});
