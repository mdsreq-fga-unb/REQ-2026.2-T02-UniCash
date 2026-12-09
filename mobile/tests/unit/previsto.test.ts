import { ehPrevisto } from '@/features/lancamentos/previsto';

describe('lançamento previsto (D32)', () => {
  it('é previsto só quando a data é posterior a hoje', () => {
    expect(ehPrevisto('2026-12-10', '2026-12-09')).toBe(true);
    expect(ehPrevisto('2026-12-09', '2026-12-09')).toBe(false);
    expect(ehPrevisto('2026-12-08', '2026-12-09')).toBe(false);
    expect(ehPrevisto('2027-01-01', '2026-12-31')).toBe(true);
  });
});
