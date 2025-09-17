import { Component, h, Prop, Event, EventEmitter } from '@stencil/core';

@Component({
  tag: 'product-specs',
  styleUrl: 'product-specs.css',
  // shadow: true,
})
export class ProductSpecs {


  @Prop({ mutable: true, reflect: true }) public visible: boolean;
  @Prop() content: any;


  @Prop() data: {
    subtitle: string,
    title: string,
    specs: Array<any>,
    img: string,
    imgs: string,
    alt: string,
    buttontext: string,
    link: string
  }
  @Event({
    eventName: 'modalOpen',
    composed: true,
    cancelable: true,
    bubbles: true,
  }) modalOpen: EventEmitter<boolean>;
  modalOpenHandler(todo: boolean) {
    this.modalOpen.emit(todo);
  }
  componentDidLoad() {
    this.modalOpenHandler(true);
  }


  private handleCancelClick = () => {

    this.visible = false;
    this.modalOpenHandler(false);
  };


  render() {
    return (
      <div class={{ "spec-wrapper": true, "visible": this.visible }}>


        <div class="spec-item-container">
          <div class="exit-icon-container"><img onClick={this.handleCancelClick} class="exit-icon" src="/assets/icons/SVG/Icono-Exit.svg" /></div>
          <div class="spec-img">
            <picture>
              <source
                srcSet={`/assets/${this.data.imgs}.png`}
                media="(max-width: 1023px)"
              />
              <source type="image/webp" srcSet={`/assets/${this.data.img}.webp`}
              />
              <img
                src={`/assets/${this.data.img}.png`}
                alt={this.data.alt}
              />
            </picture>
          </div>
          <div class="info spec-title">
            <h5>{this.data.subtitle}</h5>
            <h4>{this.data.title}</h4>
          </div>

          <div class="spec-text">
            {this.data.specs.map((specs) =>
              <div>
                <h3 class="spec-items-title">{specs.title}</h3>
                {specs.info.map((spec_item) =>
                  <div class="spec-item">
                    <img class="spec-tick" src="/assets/icons/SVG/Icono-TickFondoVioleta.svg"  />
                    <div>{spec_item}</div>

                  </div>
                )}</div>
            )}
          </div>
          {this.data.link != null ? <div style={{ display: 'flex', alignItems: 'center' }}>
            <a class="product-spec-button" href={this.data.link} target="_blank" >{this.data.buttontext}

              <svg class="downloadsvg" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" x="0px" y="0px"
                viewBox="2.347 481.387 61.558 61.559" enable-background="new 2.347 481.387 61.558 61.559"
                xmlSpace="preserve">
                <g>
                  <path fill="#FFFFFF" d="M50.753,511.9c-0.951-0.302-1.99,0.009-2.621,0.782c-4.089,4.078-8.188,8.16-12.299,12.244l-0.453,0.414
		v-33.086c0.008-0.248-0.016-0.495-0.071-0.736c-0.273-1.042-1.212-1.771-2.289-1.78c-1.318-0.01-2.395,1.05-2.405,2.367v33.228
		c-0.068-0.048-0.131-0.103-0.188-0.164c-2.462-2.478-4.929-4.952-7.401-7.425l-5.179-5.179c-0.528-0.585-1.307-0.877-2.089-0.783
		c-0.943,0.072-1.744,0.721-2.011,1.628c-0.315,0.87-0.078,1.845,0.602,2.473l16.892,16.859c0.084,0.1,0.176,0.191,0.275,0.275
		c0.99,0.838,2.471,0.715,3.308-0.275l13.23-13.214c1.236-1.221,2.496-2.465,3.693-3.717c0.266-0.266,0.462-0.594,0.57-0.954
		c0.004-0.012,0.008-0.024,0.012-0.036C52.7,513.579,51.995,512.271,50.753,511.9z"/>
                  <path fill="#FFFFFF" d="M33.126,481.387c-16.999,0-30.779,13.78-30.779,30.779s13.78,30.779,30.779,30.779
		c16.998,0,30.779-13.78,30.779-30.779S50.124,481.387,33.126,481.387z M33.126,537.945c-14.214,0-25.779-11.564-25.779-25.779
		s11.564-25.779,25.779-25.779c14.215,0,25.779,11.564,25.779,25.779S47.341,537.945,33.126,537.945z"/>
                </g>
              </svg>
            </a>
          </div>:
          null}
          
        </div>
      </div>
    );
  }

}
