import { themeFor } from './useTheme';
import { themes } from './themes';

const theme = (time: string) => themeFor(new Date(time));

describe('Themes', () => {
    it('shows fireworks from 28 december to 3 january, day and night', () => {
        expect(theme('2026-12-27T23:59')).toBe(themes.Gingerbread);
        expect(theme('2026-12-28T00:00')).toBe(themes.Fireworks);
        expect(theme('2026-12-31T23:59')).toBe(themes.Fireworks);
        // A friday, when the balls would otherwise bounce
        expect(theme('2027-01-01T16:00')).toBe(themes.Fireworks);
        expect(theme('2027-01-03T23:59')).toBe(themes.Fireworks);
        expect(theme('2027-01-04T00:00')).toBe(themes.Ghosts);
        expect(theme('2027-01-04T12:00')).toBe(themes.Cars);
        expect(theme('2027-01-31T12:00')).toBe(themes.Cars);
    });

    it('keeps the other themes', () => {
        expect(theme('2026-12-16T12:00')).toBe(themes.Cars);
        expect(theme('2026-12-18T15:00')).toBe(themes.Bouncing);
        expect(theme('2026-12-16T23:00')).toBe(themes.Ghosts);
        expect(theme('2026-12-16T04:59')).toBe(themes.Ghosts);
        expect(theme('2026-10-30T12:00')).toBe(themes.Ghosts);
        expect(theme('2026-11-06T16:00')).toBe(themes.Ghosts);
        expect(theme('2026-11-07T12:00')).toBe(themes.Cars);
        expect(theme('2026-12-13T12:00')).toBe(themes.Gingerbread);
        expect(theme('2026-12-25T23:30')).toBe(themes.Gingerbread);
    });
});
