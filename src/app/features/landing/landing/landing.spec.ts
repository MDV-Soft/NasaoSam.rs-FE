import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Landing } from './landing';

describe('Landing', () => {
  let component: Landing;
  let fixture: ComponentFixture<Landing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Landing],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Landing);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('sends every "Našao sam" button to the finder form', () => {
    const page = fixture.nativeElement as HTMLElement;
    const links = Array.from(page.querySelectorAll<HTMLAnchorElement>('a[href="/nasao-sam"]'));

    // meni, uvod i kartica na dnu
    expect(links.map((link) => link.textContent?.trim().replace(/\s+/g, ' '))).toEqual([
      'Našao si?',
      'Našao sam',
      expect.stringContaining('Našao sam'),
    ]);
  });

  describe('the last step: delivery by a courier', () => {
    const lastStep = (): HTMLElement =>
      (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>('.step')[3];
    const text = (): string => lastStep().textContent?.replace(/\s+/g, ' ') ?? '';

    it('is called "Dostava" and says a courier service delivers the item to the owner', () => {
      expect(lastStep().querySelector('h3')?.textContent?.trim()).toBe('Dostava');
      expect(text()).toContain('Kurir dostavlja predmet vlasniku');
      expect(text()).toContain('Kurirska služba preuzima predmet i dostavlja ga vlasniku');
    });

    it('says there is no meeting and no handover between the two sides', () => {
      expect(text()).toContain('Nema susreta ni primopredaje između vas');
    });

    it('no longer says that the two sides arrange a pickup', () => {
      expect(text()).not.toContain('Dogovorite preuzimanje');
      expect(text()).not.toContain('Povratak');
      expect(text()).not.toContain('Stvar se vraća vlasniku');
    });

    it('shows the courier as a station between the finder and the owner in the animation', () => {
      const handoff = lastStep().querySelector('.handoff');

      expect(handoff?.querySelector('.courier-label')?.textContent?.trim()).toBe('Kurir');
      expect(handoff?.querySelector('.track .courier')).not.toBeNull();
      expect(handoff?.querySelector('.track .parcel')).not.toBeNull();
      expect(handoff?.querySelector('.person-finder')).not.toBeNull();
      expect(handoff?.querySelector('.person-owner')).not.toBeNull();
    });

    it('keeps the animation hidden from assistive technology (it only decorates the text)', () => {
      expect(lastStep().querySelector('.handoff')?.getAttribute('aria-hidden')).toBe('true');
    });

    it('does not promise anything else about the courier (no price, no payer)', () => {
      expect(text()).not.toMatch(/cen[aeu]|plać|besplat|dinar|rsd/i);
    });
  });

  it('should show four steps', () => {
    const items = (fixture.nativeElement as HTMLElement).querySelectorAll('.step');
    expect(items.length).toBe(4);
  });
});
