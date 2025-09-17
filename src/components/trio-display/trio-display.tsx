import { Component, Host, h, Prop } from '@stencil/core';

@Component({
  tag: 'trio-display',
  styleUrl: 'trio-display.css',
  // shadow: true,
})
export class TrioDisplay {
  @Prop() dotted: boolean
  @Prop() sub_title: string;
  @Prop() main_title: string;


  render() {
    return (
      <Host>
        <section class={{ 'trio-container': true, 'dot-pattern-bg': this.dotted, 'gray-pattern-bg': !this.dotted }}>
          <div class="info trio-titles">
            <h5>{this.sub_title}</h5>
            <h4>{this.main_title}</h4>
          </div>
          <div class="card-item-container">
            <slot name="first-card" />
            <slot name="second-card" />
            <slot name="third-card" />
          </div>
        </section>
      </Host>
    );
  }

}
