import { Component, Host, h, Prop, Listen, Element, Event, EventEmitter } from '@stencil/core';

@Component({
  tag: 'hover-card',
  styleUrl: 'hover-card.css',
  // // shadow: true,
})
export class HoverCard {
  @Element() element: HTMLElement
  @Prop() switch_color: boolean;
  @Prop() card_id: string;
  @Event({
    eventName: 'cardTouch',
    composed: true,
    cancelable: true,
    bubbles: true,
  }) cardTouch: EventEmitter<string>;
  cardTouchHandler(todo: string) {
    this.cardTouch.emit(todo);
  }


  @Listen('touchstart', {passive : true})
  handleTouch() {
    this.cardTouchHandler(this.card_id)
  }

  @Listen('cardTouch', { target: 'document' })
  handleClick(ev) {
    if (ev.detail == this.card_id) {

      this.element.firstElementChild.classList.contains('secondary-view') ? this.element.firstElementChild.classList.remove('secondary-view') : this.element.firstElementChild.classList.add('secondary-view');
    } else {
      this.element.firstElementChild.classList.contains('secondary-view') ? this.element.firstElementChild.classList.remove('secondary-view') : null
    }

  }

  /**
   * Small screen info template:
              <div slot="small-screen-info">
              <div class="small-card-icon">
              <img src="/assets/icons/SVG/Icono-SmarDecisionMaking.svg" alt="" />
              </div>
              <div class="small-card-description">TITLE HERE</div>
            </div>
   */

  render() {
    return (
      <Host>
        <div class={{ 'hover-card': true, 'switch-card': this.switch_color }}>
          <div class="small-screen-info">

            <slot name="small-screen-info" />
          </div>
          <div class="main-card-info">
            <slot name="main-card-info" />
          </div>
          <div class="secondary-card-info">
            <slot name="secondary-card-info" />
          </div>
        </div>

        <div class="button-container">
          <slot name="card-button" />
        </div>
      </Host>
    );
  }

}
