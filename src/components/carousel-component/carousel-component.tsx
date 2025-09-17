import { Component, Host, h, Element, Listen, Prop } from '@stencil/core';

@Component({
  tag: 'carousel-component',
  styleUrl: 'carousel-component.css',
  // shadow: true,
})
export class CarouselComponent {
  @Element() private element: HTMLElement;
  @Prop() _lang: string = "en" || "es" || "pt";

  private carouseldictionary = {
    en: {
      ourproducts:"",// "Our Products",
      checkourproducts: "DISCOVER THE TOOLS OF INDUSTRY 4.0"
    },
    es: {
      ourproducts: "",
      checkourproducts: "DESCUBRA LAS HERRAMIENTAS DE LA INDUSTRIA 4.0"
    },
    pt: {
      ourproducts: "",
      checkourproducts: "CONHEÇA AS FERRAMENTAS DA INDÚSTRIA 4.0"
    }
  }


  slideIndex = 1;

  componentDidLoad() {
  };

  // Next/previous controls
  plusSlides(n) {
    this.showSlides(this.slideIndex += n);
  }

  // Thumbnail image controls
  currentSlide(n) {
    this.showSlides(this.slideIndex = n);
  }

  showSlides(n) {
    var i;
    var slides = this.element.querySelectorAll(".mySlides");
    var dots = this.element.querySelectorAll(".dot");
    if (n > slides.length) { this.slideIndex = 1 }
    if (n < 1) { this.slideIndex = slides.length }
    for (i = 0; i < slides.length; i++) {
      let element = slides[i] as any
      element.style.display = "none";
    }
    for (i = 0; i < dots.length; i++) {
      dots[i].className = dots[i].className.replace(" active", "");
    }

    let slidesless1 = slides[this.slideIndex - 1] as any

    slidesless1.style.display = "block";
    dots[this.slideIndex - 1].className += " active";
  }

  nextSlide() {
    let test: any = this.element.querySelector('input[name="position"]:checked');
    let value = parseInt(test.value, 10);
    test.checked = false;
    var slides = this.element.querySelectorAll("input[name=position]") as NodeListOf<HTMLInputElement>;
    // var selectedGender;
    // if (value == slides.length) {
    //   slides[0].checked = true;
    // } else {

    for (var i = 0; i < slides.length; i++) {
      let newvalue = parseInt(slides[i].value);

      if (newvalue == value + 1) {
        slides[i].checked = true;

        let prevarrow = this.element.querySelector('.carousel-prev-slide');
        prevarrow.classList.contains('hide-button') ? prevarrow.classList.remove('hide-button') : null;


        if (newvalue == slides.length) {
          let nextarrow = this.element.querySelector('.carousel-next-slide');
          nextarrow.classList.contains('hide-button') ? null : nextarrow.classList.add('hide-button');
        }

        break;
      }
    }
    // }
  }

  prevSlide() {
    let test: any = this.element.querySelector('input[name="position"]:checked');
    let value = parseInt(test.value, 10);
    test.checked = false;
    var slides = this.element.querySelectorAll("input[name=position]") as NodeListOf<HTMLInputElement>;
    // var selectedGender;
    // if (value == 1) {
    //   slides[slides.length - 1].checked = true;
    // } else {

    for (var i = 0; i < slides.length; i++) {
      let newvalue = parseInt(slides[i].value);

      if (newvalue == value - 1) {
        slides[i].checked = true;

        let nextarrow = this.element.querySelector('.carousel-next-slide');
        nextarrow.classList.contains('hide-button') ? nextarrow.classList.remove('hide-button') : null;

        if (newvalue == 1) {
          let prevarrow = this.element.querySelector('.carousel-prev-slide');
          prevarrow.classList.contains('hide-button') ? null : prevarrow.classList.add('hide-button');
        }
        break;
      }
    }
    // }
  }


  private touchstart = 0;
  // private clientY = 0;
  // private pageY = 0;
  @Listen('touchstart', { passive: true })
  handleKeyDown(ev: TouchEvent) {

    // console.log(ev.changedTouches[0]);
    // let doc = this.element.querySelector(".carousel-body");
    let doc = this.element.querySelector("#carousel");
    try {
      doc.classList.add('notouch');
      doc.classList.remove('touch');
    } catch (e) { }
    // ev.preventDefault();
    this.touchstart = ev.changedTouches[0].clientX;
    // this.clientY = ev.changedTouches[0].clientY;
    // this.pageY = ev.changedTouches[0].pageY;

  }
  // @Listen('touchmove')
  // handleMove(ev: TouchEvent) {

  // }
  @Listen('touchend')
  handleTouchEnd(ev: TouchEvent) {
    // console.log(ev.changedTouches[0]);
    const touchmove = this.touchstart - ev.changedTouches[0].clientX;
    let slide: any = this.element.querySelector('input[name="position"]:checked');
    let position = parseInt(slide.value, 10); var slides = this.element.querySelectorAll("input[name=position]") as NodeListOf<HTMLInputElement>;
    // let doc = this.element.querySelector(".carousel-body");
    let doc = this.element.querySelector("#carousel");
    if (touchmove > 100) {

      this.touchstart = 0;
      // this.clientY = 0;
      if (position != slides.length)
        this.nextSlide();
    } else if (touchmove < -100) {
      // let doc = this.element.querySelector(".carousel-body");
      // doc.classList.remove('notouch');
      this.touchstart = 0;
      // this.clientY = 0;
      if (position != 1)
        this.prevSlide();
    }
    // else {
    //   let doc = this.element.querySelector(".carousel-body");
    //   try {
    //     // doc.classList.remove('notouch');
    //     let newY = this.clientY - ev.changedTouches[0].clientY;
    //     console.log(this.clientY, this.pageY);
    //     // scrollTo({ left: ev.changedTouches[0].clientX, top: this.pageY + newY, behavior: 'smooth' })
    //   } catch (e) { }
    // }

    try {
      doc.classList.remove('notouch');
      doc.classList.add('touch');
    } catch (e) { }

  }
  render() {
    return (
      <Host>
        <div class="info carousel-title">
          <h5>{this.carouseldictionary[this._lang].ourproducts}</h5>
          <h4>{this.carouseldictionary[this._lang].checkourproducts}</h4>
        </div>
        <div class="carousel-body">
          <div class="carousel-prev-slide hide-button" onClick={() => this.prevSlide()}>
            <img src="/assets/icons/SVG/Icono-ArrowBack2.svg" alt="Industrial ioT Services" />
          </div>
          <div class="carousel-next-slide" onClick={() => this.nextSlide()}>
            <img src="/assets/icons/SVG/Icono-ArrowFront2.svg" alt="Industrial ioT Services" />
          </div>

          <slot name="carousel-slot" />

        </div>
      </Host>
    );
  }

}
