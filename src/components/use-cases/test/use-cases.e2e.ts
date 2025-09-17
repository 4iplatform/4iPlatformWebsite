import { newE2EPage } from '@stencil/core/testing';

describe('use-cases', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<use-cases></use-cases>');

    const element = await page.find('use-cases');
    expect(element).toHaveClass('hydrated');
  });
});
