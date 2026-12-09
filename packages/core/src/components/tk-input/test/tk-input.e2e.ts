import { newE2EPage } from '@stencil/core/testing';

describe('tk-input', () => {
  it('updates its value and emits change when typing', async () => {
    const page = await newE2EPage();

    await page.setContent('<tk-input></tk-input>');

    const input = await page.find('tk-input');
    const changeSpy = await input.spyOnEvent('tk-change');

    await page.$eval('tk-input input', el => {
      const inputEl = el as HTMLInputElement;
      inputEl.value = 'Hello';
      inputEl.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await page.waitForChanges();

    expect(await page.$eval('tk-input', el => (el as HTMLTkInputElement).value)).toBe('Hello');
    expect(changeSpy).toHaveReceivedEventDetail('Hello');
  });

  // Caret handling needs a real browser: the mask rewrites the field on every keystroke.
  describe('masked input caret', () => {
    const setupMasked = async (maskOptions: object, value: string, selectionStart: number, selectionEnd: number) => {
      const page = await newE2EPage();
      await page.setContent('<tk-input mode="text"></tk-input>');
      await page.$eval('tk-input', (el: any, options) => (el.maskOptions = options), maskOptions);
      await page.waitForChanges();

      await page.$eval(
        'tk-input input',
        (el: HTMLInputElement, initialValue: string, start: number, end: number) => {
          el.focus();
          el.value = initialValue;
          el.setSelectionRange(start, end);
        },
        value,
        selectionStart,
        selectionEnd,
      );
      return page;
    };

    const readInput = (page: any) => page.$eval('tk-input input', (el: HTMLInputElement) => ({ value: el.value, caret: el.selectionStart }));

    it('keeps the caret in place while editing the middle of a date-time mask', async () => {
      // The mask tk-datepicker builds for `yyyy-MM-dd HH:mm`, with the hour selected.
      const page = await setupMasked({ blocks: [4, 2, 2, 2, 2], delimiters: ['-', '-', ' ', ':'], numericOnly: true }, '2026-08-04 09:30', 11, 13);

      await page.keyboard.type('13');
      await page.waitForChanges();

      expect(await readInput(page)).toEqual({ value: '2026-08-04 13:30', caret: 13 });
    });

    it('keeps the caret in place while editing the middle of a date mask', async () => {
      const page = await setupMasked({ date: true, datePattern: ['Y', 'm', 'd'], delimiter: '-' }, '2026-08-04', 5, 7);

      await page.keyboard.type('1');
      await page.waitForChanges();

      expect(await readInput(page)).toEqual({ value: '2026-10-04', caret: 6 });
    });

    it('keeps the caret at the end when typing at the end of a mask', async () => {
      // The mask appends its delimiter after the year block; the caret has to follow it.
      const page = await setupMasked({ date: true, datePattern: ['Y', 'm', 'd'], delimiter: '-' }, '202', 3, 3);

      await page.keyboard.type('6');
      await page.waitForChanges();

      expect(await readInput(page)).toEqual({ value: '2026-', caret: 5 });
    });

    it('rejects a character typed into the middle of a full blocks mask', async () => {
      const page = await setupMasked({ blocks: [4, 2, 2, 2, 2], delimiters: ['-', '-', ' ', ':'], numericOnly: true }, '2026-08-04 09:30', 12, 12);

      await page.keyboard.type('5');
      await page.waitForChanges();

      expect(await readInput(page)).toEqual({ value: '2026-08-04 09:30', caret: 12 });
    });

    it('keeps the caret in place when the value the user typed comes back reformatted', async () => {
      // A controlled consumer normalising the value mid-typing (tk-datepicker turning
      // "09:30" into "09:30 AM") must not push the caret to the end of the field.
      const page = await setupMasked({ blocks: [4, 2, 2, 2, 2], delimiters: ['-', '-', ' ', ':'], numericOnly: true }, '2026-08-04 09:3', 15, 15);

      await page.keyboard.type('0');
      await page.$eval('tk-input', (el: any) => (el.value = '2026-08-04 09:30 AM'));
      await page.waitForChanges();

      expect(await readInput(page)).toEqual({ value: '2026-08-04 09:30 AM', caret: 16 });
    });

    it('keeps the caret inside the field when the reformatted value is shorter', async () => {
      // A shorter value can only reach caret restoration through a range selection: with a
      // collapsed caret the prefix guard in `writeNativeValue` already implies the incoming
      // value reaches at least as far as the caret.
      // Note this pins the observable outcome, not the `Math.min` in `restoreCaret` — an
      // out-of-range `setSelectionRange` is clamped by the browser itself, so that guard
      // cannot be distinguished from its absence through the DOM.
      const page = await setupMasked({ blocks: [4, 2, 2, 2, 2], delimiters: ['-', '-', ' ', ':'], numericOnly: true }, '2026-08-04 09:3', 15, 15);

      // A real keystroke is what arms the caret-following; writing `value` alone never does.
      await page.keyboard.type('0');
      // Select from inside the untouched prefix to the end, so the prefix still matches while
      // the caret (the end of the selection) lands beyond the shorter value.
      await page.$eval('tk-input input', (el: HTMLInputElement) => el.setSelectionRange(4, 16));
      await page.$eval('tk-input', (el: any) => (el.value = '2026-08'));
      await page.waitForChanges();

      expect(await readInput(page)).toEqual({ value: '2026-08', caret: 7 });
    });
  });
});
