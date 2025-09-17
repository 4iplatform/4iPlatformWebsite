import { newE2EPage } from '@stencil/core/testing';

describe('contact-us', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<contact-us></contact-us>');

    const element = await page.find('contact-us');
    expect(element).toHaveClass('hydrated');
  });
});
