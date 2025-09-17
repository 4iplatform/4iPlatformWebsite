import { Component, Host, h, Prop } from '@stencil/core';

@Component({
  tag: 'landing-info',
  styleUrl: 'landing-info.css',
  // // shadow: true,
})
export class Landinginfo {
  @Prop() dotted: boolean;
  @Prop() _title: string;
  @Prop() subtitle: string;
  @Prop() switch_order: boolean;
  @Prop() display_button: boolean = true;
  @Prop() background: string;
  @Prop() switch_color : boolean;

  render() {
    return (
      <Host>
        <section class={{ 'section-container': true, 'switch-title-color' : this.switch_color, [`${this.background}`] : true , 'hide-button': !this.display_button }}>

          <div class={{ "grid-12": true, "switch_order": this.switch_order }}>
            <div class="medium-screen-title info">
              <h5>{this.subtitle}</h5>
              <h4>{this._title}</h4>
            </div>
            <div class="col-1-7 info">
              <slot name="item-start" />
            </div>
            <div class="col-7-13 info">
              <slot name="item-end" />
            </div>
          </div>
        </section>
      </Host>
    );
  }

}
