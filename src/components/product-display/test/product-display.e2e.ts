import { newE2EPage } from '@stencil/core/testing';

describe('product-display', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<product-display></product-display>');

    const element = await page.find('product-display');
    expect(element).toHaveClass('hydrated');
  });
});
