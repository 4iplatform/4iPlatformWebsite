import { newE2EPage } from '@stencil/core/testing';

describe('data-applications', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<data-applications></data-applications>');

    const element = await page.find('data-applications');
    expect(element).toHaveClass('hydrated');
  });
});
