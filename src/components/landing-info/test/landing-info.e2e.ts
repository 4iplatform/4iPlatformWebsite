import { newE2EPage } from '@stencil/core/testing';

describe('landing-info', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<landing-info></landing-info>');

    const element = await page.find('landing-info');
    expect(element).toHaveClass('hydrated');
  });
});
