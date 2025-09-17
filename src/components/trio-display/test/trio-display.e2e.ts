import { newE2EPage } from '@stencil/core/testing';

describe('trio-display', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<trio-display></trio-display>');

    const element = await page.find('trio-display');
    expect(element).toHaveClass('hydrated');
  });
});
