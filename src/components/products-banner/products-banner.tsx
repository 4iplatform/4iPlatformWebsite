import { Component, Host, h, Prop } from '@stencil/core';

@Component({
  tag: 'products-banner',
  styleUrl: 'products-banner.css',
  // shadow: true,
})
export class ProductsBanner {
  @Prop() main_title: string;
  @Prop() test: string;
  @Prop() text: string;
  @Prop() text1: string;

  /**
   * This prop will set the background image.
   */
  @Prop() page: string;

  render() {
    return (
      <Host>
        <div class={{ 'products-banner-container': true, [`${this.page}`]: true, 'in-down': true }}>
          <div>
            <h1>{this.main_title}</h1>
            {this.text1 ? <p><b>{this.text1}</b></p> : null}
            <p>{this.text}</p>
            <div class="arrow-down">
              <img src="/assets/icons/SVG/Icono-FlechaAbajo.svg" alt="Increase Plant Productivity" />
            </div>
          </div>

        </div>
      </Host>
    );
  }

}
