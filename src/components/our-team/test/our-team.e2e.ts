import { newE2EPage } from '@stencil/core/testing';

describe('our-team', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<our-team></our-team>');

    const element = await page.find('our-team');
    expect(element).toHaveClass('hydrated');
  });
});
