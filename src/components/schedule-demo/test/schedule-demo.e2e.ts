import { newE2EPage } from '@stencil/core/testing';

describe('schedule-demo', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<schedule-demo></schedule-demo>');

    const element = await page.find('schedule-demo');
    expect(element).toHaveClass('hydrated');
  });
});
