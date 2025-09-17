import { newE2EPage } from '@stencil/core/testing';

describe('hover-card', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<hover-card></hover-card>');

    const element = await page.find('hover-card');
    expect(element).toHaveClass('hydrated');
  });
});
