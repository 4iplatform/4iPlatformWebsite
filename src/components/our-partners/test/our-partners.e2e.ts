import { newE2EPage } from '@stencil/core/testing';

describe('our-partners', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<our-partners></our-partners>');

    const element = await page.find('our-partners');
    expect(element).toHaveClass('hydrated');
  });
});
