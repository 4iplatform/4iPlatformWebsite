import { newE2EPage } from '@stencil/core/testing';

describe('app-redirect', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<app-redirect></app-redirect>');

    const element = await page.find('app-redirect');
    expect(element).toHaveClass('hydrated');
  });
});
