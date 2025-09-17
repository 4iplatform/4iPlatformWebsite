import { newE2EPage } from '@stencil/core/testing';

describe('data-collection', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<data-collection></data-collection>');

    const element = await page.find('data-collection');
    expect(element).toHaveClass('hydrated');
  });
});
