import { Component, Host, h, Prop } from '@stencil/core';

@Component({
  tag: 'product-display',
  styleUrl: 'product-display.css',
  // shadow: true
})
export class ProductDisplay {
  // @Prop() gray_bg : boolean;
  /**BACKGROUND OPTIONS:
   * gray_bg
   * white_bg
   * dot_bg
   */
  @Prop() background: string;
  @Prop() switch_color: boolean;
  @Prop() switch_order: boolean;


  render() {
    return (
      <Host>
        <section class={{ 'product-display-container': true, 'switch': this.switch_color, [`${this.background}`]: true }}>
          <div class="grid-12">
            <div class={{ 'col-1-7': true, 'info': true, 'flex-item': true, 'switch-order': this.switch_order }}>
              <slot name="item-start" />
            </div>
            <div class={{ 'col-7-13': true, 'info': true, 'flex-item': true, 'switch-order': this.switch_order }}>
              <slot name="item-end" />
            </div>
            <div class={{ "buttons-slot": true, "switch-order": this.switch_order }}>

              <slot name="buttons" />
            </div>
          </div>
        </section>
      </Host>
    );
  }

}
