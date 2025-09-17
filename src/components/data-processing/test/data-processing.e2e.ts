import { newE2EPage } from '@stencil/core/testing';

describe('data-processing', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<data-processing></data-processing>');

    const element = await page.find('data-processing');
    expect(element).toHaveClass('hydrated');
  });
});
