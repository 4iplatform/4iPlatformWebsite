import { newE2EPage } from '@stencil/core/testing';

describe('carousel-component', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<carousel-component></carousel-component>');

    const element = await page.find('carousel-component');
    expect(element).toHaveClass('hydrated');
  });
});
