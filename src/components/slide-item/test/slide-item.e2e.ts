import { newE2EPage } from '@stencil/core/testing';

describe('slide-item', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<slide-item></slide-item>');

    const element = await page.find('slide-item');
    expect(element).toHaveClass('hydrated');
  });
});
