import { newE2EPage } from '@stencil/core/testing';

describe('product-specs', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<product-specs></product-specs>');

    const element = await page.find('product-specs');
    expect(element).toHaveClass('hydrated');
  });
});
