import { Component, Host, h, Prop, Element } from '@stencil/core';
type OeeMenu = {
  whatisoee: string,
  aboutoeeasy: string,
  benefits: string,
  howitworks: string,
  casestudy: string,
  calculator: string,
  contactus: string,
  support: string,
  developer: string,
  bookdemo: string
}
@Component({
  tag: 'oeeasy-header',
  styleUrl: 'oeeasy-header.css',
  //shadow: true,
})
export class OeeasyHeader {
  @Prop() _headerlang: string = "en" || "es" || "pt";
  @Element() element: HTMLElement;
  OpenCloseMenu() {
    // console.log("openclose");
    let menu = this.element.querySelector('#oeeasy-small-screen-menu');
    menu.classList.contains('visible') ? menu.classList.remove('visible') : menu.classList.add('visible');

  }

  // OpenCloseLang() {
  //   let langel = this.element.querySelector('.alt-lang');
  //   langel.classList.contains('visible') ? langel.classList.remove('visible') : langel.classList.add('visible');
  // }

  private dictionary: { en: OeeMenu, es: OeeMenu, pt: OeeMenu } = {
    en: {
      whatisoee: 'What is OEE?',
      aboutoeeasy: 'About OEEasy',
      benefits: 'Benefits',
      howitworks: 'HOW IT WORKS',
      casestudy: 'CASE STUDY',
      calculator: 'OEE Calculator',
      contactus: 'CONTACT US',
      support: 'Support',
      developer: "Developer",
      bookdemo: "Book a Demo"
    },
    es: {
      whatisoee: '¿Qué es OEE?',
      aboutoeeasy: 'Sobre OEEasy',
      benefits: 'Beneficios',
      howitworks: '¿CÓMO FUNCIONA?',
      casestudy: 'CASO DE ÉXITO',
      calculator: 'Calculadora OEE',
      contactus: 'CONTACTO',
      support: 'Support',
      developer: "Developer",
      bookdemo: "Agende su Demo"
    },
    pt: {
      whatisoee: 'O que é OEE?',
      aboutoeeasy: 'Sobre OEEasy',
      benefits: 'Benefícios',
      howitworks: 'COMO FUNCIONA?',
      casestudy: 'HISTÓRIA DE SUCESSO',
      calculator: 'Calculadora OEE',
      contactus: 'CONTATO',
      support: 'Support',
      developer: "Developer",
      bookdemo: "Agende sua Demo"
    }
  }

  render() {
    return (
      <Host>
        <header class="header" id="header">
          <div class="header-info">
            <a href="https://4iplatform.com/meet" target="_blank" class="header-info-data orange">{this.dictionary[this._headerlang].bookdemo}</a>
            <a href="https://4iplatform.com"  class="header-info-data oeeasy-img"><img width="219" height="51" src="/assets/Logos/4iplatform-logo-2.png" alt="4iplatform" /></a>
            <a href="mailto:sales@4iplatform.com" class="header-info-data">sales@4iplatform.com</a>
            <span class="header-info-data support">+1 412 257 1505</span>
            <a href="https://support.4iplatform.com" class="header-info-data support">{this.dictionary[this._headerlang].support}</a>
            <a href="https://developer.4iplatform.com" class="header-info-data support">{this.dictionary[this._headerlang].developer}</a>
          </div>
          <div class="oeeasy-header-menu">
            <stencil-route-link url={this._headerlang === 'en' ? `/oeeasy` : `/${this._headerlang}/oeeasy`} class="menu-logo-cont"><img class="menu-logo" width="439" height="114" src="/assets/Logos/oeeasy-logo-color.png" alt="oeeasy" /></stencil-route-link >
            <div class="oeeasy-menu-btn" onClick={() => this.OpenCloseMenu()}>
              <img width="25" height="18" alt="menu-icon" class="oeeasy-menu-btn-img" src="/assets/icons/SVG/Icono-HamburguesaBlue.svg" />
            </div>
            <ul class="flex-ul">
              <li class="menu-item products">
                {/* <div>
                  OEE
                </div> */}
                   <stencil-route-link url={this._headerlang === 'en' ? `/oeeasy` : `/${this._headerlang}/oeeasy`}>OEE</stencil-route-link >
                <ul class="products-list">
                  <li class="sub-menu-item"><stencil-route-link url={this._headerlang === 'en' ? `/oeeasy#what-is-oee` : `/${this._headerlang}/oeeasy#what-is-oee`}>{this.dictionary[this._headerlang].whatisoee}</stencil-route-link ></li>
                  <li class="sub-menu-item"><stencil-route-link url={this._headerlang === 'en' ? `/oeeasy#about-oeeasy` : `/${this._headerlang}/oeeasy#about-oeeasy`}>{this.dictionary[this._headerlang].aboutoeeasy}</stencil-route-link ></li>
                  <li class="sub-menu-item"><stencil-route-link url={this._headerlang === 'en' ? `/oeeasy#benefits` : `/${this._headerlang}/oeeasy#benefits`}>{this.dictionary[this._headerlang].benefits}</stencil-route-link ></li>
                </ul>
              </li>
              <li class="menu-item">
                <stencil-route-link url={this._headerlang == 'en' ? `/oeeasy/how-it-works` : `/${this._headerlang}/oeeasy/how-it-works`}>{this.dictionary[this._headerlang].howitworks}</stencil-route-link >
              </li>
              <li class="menu-item products">
                {/* <div>
                  {this.dictionary[this._headerlang].casestudy}
                </div> */}
                <stencil-route-link url={this._headerlang == 'en' ? `/oeeasy/case-study` : `/${this._headerlang}/oeeasy/case-study`}>{this.dictionary[this._headerlang].casestudy}</stencil-route-link >
                <ul class="products-list">
                  <li class="sub-menu-item"><stencil-route-link url={this._headerlang == 'en' ? `/oeeasy/case-study#oee-calculator` : `/${this._headerlang}/oeeasy/case-study#oee-calculator`}>{this.dictionary[this._headerlang].calculator}</stencil-route-link ></li>
                </ul>
              </li>
              <li class="menu-item">
                <div>
                  <a  href={this._headerlang == 'en' ? '/contact-us' : `/${this._headerlang}/contact-us`}>{this.dictionary[this._headerlang].contactus}
                  </a>
                </div>
              </li>
            </ul>
          </div>
          <div onClick={() => this.OpenCloseMenu()} class="oeeasy-small-screen-menu" id="oeeasy-small-screen-menu">

            <div class="menu-item-2 products-2">
            <stencil-route-link url={this._headerlang === 'en' ? `/oeeasy` : `/${this._headerlang}/oeeasy`}>OEE</stencil-route-link >
              <stencil-route-link class="sub-menu-item-2" url={this._headerlang === 'en' ? `/oeeasy#what-is-oee` : `/${this._headerlang}/oeeasy#what-is-oee`}>{this.dictionary[this._headerlang].whatisoee}</stencil-route-link >
              <stencil-route-link class="sub-menu-item-2" url={this._headerlang === 'en' ? `/oeeasy#about-oeeasy` : `/${this._headerlang}/oeeasy#about-oeeasy`}>{this.dictionary[this._headerlang].aboutoeeasy}</stencil-route-link >
              <stencil-route-link class="sub-menu-item-2" url={this._headerlang === 'en' ? `/oeeasy#benefits` : `/${this._headerlang}/oeeasy#benefits`}>{this.dictionary[this._headerlang].benefits}</stencil-route-link >
            </div>
            <stencil-route-link class="menu-item-2" url={this._headerlang == 'en' ? `/oeeasy/how-it-works` : `/${this._headerlang}/oeeasy/how-it-works`}>{this.dictionary[this._headerlang].howitworks}</stencil-route-link >
            <div class="menu-item-2 products-2">
              {/* {this.dictionary[this._headerlang].casestudy} */}
              <stencil-route-link url={this._headerlang == 'en' ? `/oeeasy/case-study` : `/${this._headerlang}/oeeasy/case-study`}>{this.dictionary[this._headerlang].casestudy}</stencil-route-link >
              <stencil-route-link class="sub-menu-item-2" url={this._headerlang == 'en' ? `/oeeasy/case-study` : `/${this._headerlang}/oeeasy/case-study`}>{this.dictionary[this._headerlang].calculator}</stencil-route-link >
            </div>
            <a class="menu-item-2" href={this._headerlang == 'en' ? '/contact-us' : `/${this._headerlang}/contact-us`}>{this.dictionary[this._headerlang].contactus}</a>
            <a  class="menu-item-2" href="https://developer.4iplatform.com">{this.dictionary[this._headerlang].developer}</a>
            <span class="menu-item-2 support">
              <div class="flex-menu-item">
                <a href="https://support.4iplatform.com">{this.dictionary[this._headerlang].support}</a> <a href="https://4iplatform.com" class="header-info-data"><img loading="lazy" width="678" height="156" src="/assets/4i-platform-logo.png" alt="4iplatform.com" /></a>
              </div>
            </span>
          </div>
        </header>
      </Host>
    );
  }

}

