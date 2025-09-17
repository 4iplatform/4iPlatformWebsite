import { Component, Host, h, Prop, Element } from '@stencil/core';

@Component({
  tag: 'slide-item',
  styleUrl: 'slide-item.css',
  // shadow: true,
})
export class SlideItem {
  @Element() element: HTMLElement;
  @Prop() imagename: string;
  @Prop() _title: string;
  @Prop() subtitle: string
  @Prop() description: string;
  @Prop() _link: string;
  @Prop() altText: string




  render() {
    return (
      <Host>
        <div class="slide-item-container">
          <div class="slide-img-container">
            <img loading="lazy" style={{ height: '100%' }} src={`/assets/${this.imagename}.png`} alt={this.altText || "Industrial ioT Services"} />
          </div>
          <div class="slide-text-container" style={{ padding: '1rem' }}>
            <h5>{this.subtitle}</h5>
            <h4>{this._title}</h4>
            <p>{this.description}</p>
          </div>
        </div>
        <stencil-route-link url={this._link}><span class="link-span"></span></stencil-route-link>
      </Host>
    );
  }

}
