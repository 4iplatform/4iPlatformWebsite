import { newE2EPage } from '@stencil/core/testing';

describe('site-root', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<site-root></site-root>');

    const element = await page.find('site-root');
    expect(element).toHaveClass('hydrated');
  });
});
