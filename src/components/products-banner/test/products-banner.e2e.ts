import { newE2EPage } from '@stencil/core/testing';

describe('products-banner', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<products-banner></products-banner>');

    const element = await page.find('products-banner');
    expect(element).toHaveClass('hydrated');
  });
});
