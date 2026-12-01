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

  describe('the last step: the platform carries out the handover', () => {
    const lastStep = (): HTMLElement =>
      (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>('.step')[3];
    const text = (): string => lastStep().textContent?.replace(/\s+/g, ' ') ?? '';

    it('is called "Primopredaja" and says that we carry out the handover', () => {
      expect(lastStep().querySelector('h3')?.textContent?.trim()).toBe('Primopredaja');
      expect(text()).toContain('Primopredaju sprovodimo mi');
      expect(text()).toContain('Mi preuzimamo predmet od nalazača i predajemo ga vlasniku');
    });

    it('says there is no direct contact between the finder and the owner', () => {
      expect(text()).toContain('Nalazač i vlasnik nemaju direktan kontakt');
    });

    it('no longer mentions a courier or that the two sides arrange a pickup', () => {
      expect(text()).not.toMatch(/kurir/i);
      expect(text()).not.toContain('Dogovorite preuzimanje');
      expect(text()).not.toContain('Povratak');
      expect(text()).not.toContain('Stvar se vraća vlasniku');
    });

    it('shows the platform between the finder and the owner in the animation', () => {
      const handoff = lastStep().querySelector('.handoff');

      expect(handoff?.querySelector('.track .middleman-label')?.textContent?.trim()).toBe(
        'NasaoSam',
      );
      expect(handoff?.querySelector('.track .middleman .middleman-mark')).not.toBeNull();
      expect(handoff?.querySelector('.track .parcel')).not.toBeNull();
      expect(handoff?.querySelector('.person-finder .person-label')?.textContent?.trim()).toBe(
        'Nalazač',
      );
      expect(handoff?.querySelector('.person-owner .person-label')?.textContent?.trim()).toBe(
        'Vlasnik',
      );
    });

    it('puts the platform on the only path between the finder and the owner', () => {
      const handoff = lastStep().querySelector('.handoff') as HTMLElement;
      const parts = Array.from(handoff.children).map((child) => child.className.split(' ')[0]);

      // nalazač → staza → vlasnik; a na stazi je samo platforma (i paket koji kroz nju prolazi)
      expect(parts).toEqual(['person', 'track', 'person']);
      expect(handoff.children[0].classList).toContain('person-finder');
      expect(handoff.children[2].classList).toContain('person-owner');
      expect(
        Array.from(handoff.querySelector('.track')?.children ?? []).map((c) => c.className),
      ).toEqual(['middleman', 'parcel']);
    });

    it('keeps the animation hidden from assistive technology (it only decorates the text)', () => {
      expect(lastStep().querySelector('.handoff')?.getAttribute('aria-hidden')).toBe('true');
    });

    it('does not promise anything about price or who pays', () => {
      expect(text()).not.toMatch(/cen[aeu]|plać|besplat|dinar|rsd/i);
    });
  });

  it('should show four steps', () => {
    const items = (fixture.nativeElement as HTMLElement).querySelectorAll('.step');
    expect(items.length).toBe(4);
  });
});
