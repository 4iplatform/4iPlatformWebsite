import { Component, Host, h, Element, Prop } from '@stencil/core';
type Menu = {
  mail: string,
  support: string,
  developer: string,
  products: string,
  cases: string,
  shop: string,
  news: string,
  contact: string,
  datacollection: string,
  dataprocessing: string,
  dataapplications: string,
  tools: string,
  bookdemo: string
}

@Component({
  tag: 'header-component',
  styleUrl: 'header-component.css',
  // shadow: true,
})


export class HeaderComponent {
  @Prop() _headerlang: string = "en" || "es" || "pt";
  @Element() element: HTMLElement;
  OpenCloseMenu() {
    // console.log("openclose");
    let menu = this.element.querySelector('#small-screen-menu');
    menu.classList.contains('visible') ? menu.classList.remove('visible') : menu.classList.add('visible');

  }

  // OpenCloseLang() {
  //   let langel = this.element.querySelector('.alt-lang');
  //   langel.classList.contains('visible') ? langel.classList.remove('visible') : langel.classList.add('visible');
  // }

  private dictionary: { en: Menu, es: Menu, pt: Menu } = {
    en: {
      mail: "sales@4iplatform.com",
      support: "Support",
      developer: "Developer",
      products: "PRODUCTS",
      cases: "USE CASES",
      shop: "STORE",
      news: "BLOG",
      contact: "CONTACT",
      datacollection: "Data Collection",
      dataprocessing: "Data Processing",
      dataapplications: "Data Analysis",
      tools: "4i Tools",
      bookdemo: "Book a Demo"
    },
    es: {
      mail: "sales@4iplatform.com",
      support: "Support",
      developer: "Developer",
      products: "PRODUCTOS",
      cases: "CASOS",
      shop: "TIENDA",
      news: "BLOG",
      contact: "CONTACTO",
      datacollection: "Adquisición de datos",
      dataprocessing: "Procesamiento de datos",
      dataapplications: "Análisis de datos",
      tools: "Herramientas 4i",
      bookdemo: "Agende su Demo"
    },
    pt: {
      mail: "sales@4iplatform.com",
      support: "Support",
      developer: "Developer",
      products: "PRODUTOS",
      cases: "CASOS",
      shop: "LOJA",
      news: "BLOG",
      contact: "CONTATO",
      datacollection: "Aquisição de dados",
      dataprocessing: "Processamento de dados",
      dataapplications: "Análise de dados",
      tools: "Ferramentas 4i",
      bookdemo: "Agende sua Demo"
    }
  }

  render() {
    return (
      <Host>
        <header class="header" id="header">
          <div class="header-info">
            <a href="https://4iplatform.com/meet" target="_blank" class="header-info-data orange">{this.dictionary[this._headerlang].bookdemo}</a>
            <a href={this._headerlang == 'en' ? `/oeeasy` : `/${this._headerlang}/oeeasy`}  class="header-info-data oeeasy-img"><img width="93" height="30" src="/assets/Logos/oee_logo-curvasFull.svg" alt="OEEasy" /></a>
            <a href="mailto:sales@4iplatform.com" class="header-info-data">sales@4iplatform.com</a>
            <span class="header-info-data support">+1 412 257 1505</span>
            <a href="https://support.4iplatform.com" class="header-info-data support">{this.dictionary[this._headerlang].support}</a>
            <a href="https://developer.4iplatform.com" class="header-info-data support">{this.dictionary[this._headerlang].developer}</a>
          </div>
          <div class="header-menu">
            <stencil-route-link url={this._headerlang === 'en' ? `/` : `/${this._headerlang}/`} class="menu-logo-cont"><img class="menu-logo" width="288" height="66" src="/assets/4i-platform-logo.png" alt="4iplatform.com" /></stencil-route-link >
            <div class="menu-btn" onClick={() => this.OpenCloseMenu()}>
              <img alt="menu" width="25" height="18" class="menu-btn-img" src="/assets/icons/SVG/Icono-HamburguesaBlue.svg" />
            </div>
            <ul class="flex-ul">
              <li class="menu-item">
                <stencil-route-link url={this._headerlang === 'en' ? `/` : `/${this._headerlang}/`}>
                  {/* <div> */}
                  HOME
                  {/* </div> */}
                </stencil-route-link ></li>
              <li class="menu-item products">
                <div>
                  {this.dictionary[this._headerlang].products}
                  {/* <span class="menu-icon"></span> */}
                </div>
                <ul class="products-list">
                  <li class="sub-menu-item"><stencil-route-link url={this._headerlang == 'en' ? `/data-collection` : `/${this._headerlang}/data-collection`}>{this.dictionary[this._headerlang].datacollection}</stencil-route-link ></li>
                  <li class="sub-menu-item"><stencil-route-link url={this._headerlang == 'en' ? `/data-processing` : `/${this._headerlang}/data-processing`}>{this.dictionary[this._headerlang].dataprocessing}</stencil-route-link ></li>
                  <li class="sub-menu-item"><stencil-route-link url={this._headerlang == 'en' ? `/data-applications` : `/${this._headerlang}/data-applications`}>{this.dictionary[this._headerlang].dataapplications}</stencil-route-link ></li>
                  <li class="sub-menu-item"><stencil-route-link url={this._headerlang == 'en' ? `/tools` : `/${this._headerlang}/tools`}>{this.dictionary[this._headerlang].tools}</stencil-route-link ></li>
                </ul>
              </li>
              <li class="menu-item">
                {/* <div> */}
                <stencil-route-link url={this._headerlang == 'en' ? `/use-cases` : `/${this._headerlang}/use-cases`}>{this.dictionary[this._headerlang].cases}</stencil-route-link >
                {/* </div> */}
              </li>
              <li class="menu-item">
                <div>
                  <a href="https://blog.4iplatform.com">{this.dictionary[this._headerlang].news}
                  </a>
                </div>
              </li>
              <li class="menu-item">
                {/* <div> */}
                <stencil-route-link url={this._headerlang == 'en' ? `/contact-us` : `/${this._headerlang}/contact-us`}>{this.dictionary[this._headerlang].contact}</stencil-route-link >
                {/* </div> */}
              </li>
              <li class="menu-item">
                <div>
                  <a href="https://store.4iplatform.com">{this.dictionary[this._headerlang].shop}</a>
                </div>
              </li>
            </ul>
          </div>
          <div onClick={() => this.OpenCloseMenu()} class="small-screen-menu" id="small-screen-menu">
            <stencil-route-link class="menu-item-2"url={this._headerlang === 'en' ? `/` : `/${this._headerlang}/`}>HOME</stencil-route-link >
            <div class="menu-item-2 products-2">{this.dictionary[this._headerlang].products}
              <stencil-route-link class="sub-menu-item-2" url={this._headerlang == 'en' ? `/data-collection` : `/${this._headerlang}/data-collection`}>{this.dictionary[this._headerlang].datacollection}</stencil-route-link >
              <stencil-route-link class="sub-menu-item-2" url={this._headerlang == 'en' ? `/data-processing` : `/${this._headerlang}/data-processing`}>{this.dictionary[this._headerlang].dataprocessing}</stencil-route-link >
              <stencil-route-link class="sub-menu-item-2" url={this._headerlang == 'en' ? `/data-applications` : `/${this._headerlang}/data-applications`}>{this.dictionary[this._headerlang].dataapplications}</stencil-route-link >
              <stencil-route-link class="sub-menu-item-2" url={this._headerlang == 'en' ? `/tools` : `/${this._headerlang}/tools`}>{this.dictionary[this._headerlang].tools}</stencil-route-link >
            </div>
            <stencil-route-link class="menu-item-2" url={this._headerlang == 'en' ? `/use-cases` : `/${this._headerlang}/use-cases`}>{this.dictionary[this._headerlang].cases}</stencil-route-link >
            <a class="menu-item-2" href="https://blog.4iplatform.com">{this.dictionary[this._headerlang].news}
            </a>
            <a class="menu-item-2" href="https://store.4iplatform.com">{this.dictionary[this._headerlang].shop}</a>
            <stencil-route-link class="menu-item-2" url={this._headerlang == 'en' ? `/contact-us` : `/${this._headerlang}/contact-us`}>{this.dictionary[this._headerlang].contact}</stencil-route-link >
            <a  class="menu-item-2" href="https://developer.4iplatform.com">{this.dictionary[this._headerlang].developer}</a>
            <span class="menu-item-2">
              <div class="flex-menu-item">
              <a href="https://support.4iplatform.com">{this.dictionary[this._headerlang].support}</a> <a href={this._headerlang == 'en' ? `/oeeasy` : `/${this._headerlang}/oeeasy`} rel="noreferrer" class="header-info-data"><img loading="lazy" width="126" height="40" src="/assets/Marca-Oeeasy-s.png" alt="OEEasy" /></a>
              </div>
            </span>
          </div>
        </header>
      </Host>
    );
  }

}
