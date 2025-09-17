import { newE2EPage } from '@stencil/core/testing';

describe('tools-4i', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<tools-4i></tools-4i>');

    const element = await page.find('tools-4i');
    expect(element).toHaveClass('hydrated');
  });
});
