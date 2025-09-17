import { Component, h, Element, Host, Prop } from '@stencil/core';

@Component({
  tag: 'use-cases',
  styleUrl: 'use-cases.css',
  // shadow: true
})
export class UseCases {
  @Prop() casesLang: string = "en" || "es";
  @Element() public use_element: HTMLElement;
  private slideIndex = 1;
  private dictionary = {
    en: {
      title: {
        1: "WE PROVIDE IIOT SOLUTIONS ALL",
        2: "AROUND THE WORLD FOR SMALL",
        3: "AND LARGE SCALE INDUSTRIES"
      },
      differentindustries: "",
      anytype: "4i PLATFORM WORKS FOR ANY TYPE OF INDUSTRY",
      manufacturing: "MANUFACTURING",
      food: "FOOD & BEVERAGE",
      pharma: "PHARMACEUTICAL",
      chemical: "CHEMICAL",
      metallurgical: "METALLURGICAL",
      automotive: "AUTOMOTIVE",
      packaging: "PACKAGING & CONTAINERS",
      building: "BUILDING MATERIALS",
      industry4i: "INDUSTRY 4.0:",
      futureishere: "THE FUTURE IS HERE",
      customers: "+98 UPGRADING CUSTOMERS",
      countries: "+18 COUNTRIES",
      partners: "+10 PARTNERS & RESELLERS",
      roi: "<7 MONTHS ROI",
      newprojects: "236% CUSTOMIZABLE PROJECTS",
      actualresults: "Actual Results",
      whatclientssay: "WHAT OUR CLIENTS SAY",
      quote1: "OEEasy is a before and after. I don't see the possibility of going back and running things the way we used to.",
      quote1author: "Andrés Bodoira, Operations Manager.",
      quote2: "With the implementation of OEEasy we were able to start getting data directly from the teams. It allowed us to create dashboards that provide information, achieving deeper analysis.",
      quote2author: "Gonzalo Marizcurena, Head of Packaging.",
      quote3: "With the implementation of the system, we gained a real understanding of opportunities to increase production.",
      quote3author: "Germán Sandrigo, Plant Manager.",
      checknews: "Use Cases"
    },
    es: {
      title: {
        1: "Brindamos soluciones IIoT en",
        2: "todo el mundo para pequeñas",
        3: "y grandes industrias"
      },
      differentindustries: "",
      anytype: "4i PLATFORM SE ADAPTA A DIFERENTES INDUSTRIAS",
      manufacturing: "Manufactura",
      food: "Alimentos y Bebidas",
      pharma: "Farmacéutica",
      chemical: "Química",
      metallurgical: "Metalúrgica",
      automotive: "Automotriz",
      packaging: "Envases y Contenedores",
      building: "Materiales de construcción",
      industry4i: "INDUSTRIA 4.0:",
      futureishere: "EL FUTURO SE ENCUENTRA AQUÍ",
      customers: "+98 CLIENTES",
      countries: "+18 PAÍSES",
      partners: "+10 SOCIOS Y REVENDEDORES",
      roi: "RETORNO DE LA INVERSIÓN <7 MESES",
      newprojects: "236% PROYECTOS PERSONALIZADOS",
      actualresults: "Resultados Reales",
      whatclientssay: "LO QUE DICEN NUESTROS CLIENTES",
      quote1: "OEEasy es un antes y un después. No veo la posibilidad de volver atrás y manejar las cosas como solíamos hacerlo.",
      quote2: "Con la implementación de OEEasy pudimos comenzar a obtener datos directamente desde los equipos. Nos permitió crear dashboards que aportan información, logrando profundizar el análisis.",
      quote3: "Con la implementación del sistema, obtuvimos una comprensión real de las oportunidades para incrementar la producción.",
      quote1author: "Andrés Bodoira, Gerente de Operaciones.",
      quote2author: "Gonzalo Marizcurena, Jefe de Envases.",
      quote3author: "Germán Sandrigo, Gerente de Planta.",
      checknews: "Casos de Éxito"
    },
    pt: {
      title: {
        1: "Nós fornecemos soluções IoT em",
        2: "todo o mundo para pequenas",
        3: "e grandes indústrias"
      },
      differentindustries: "",
      anytype: "4i PLATFORM FUNCIONA PARA QUALQUER TIPO DE SETOR",
      manufacturing: "Manufatura",
      food: "Alimentos e Bebidas",
      pharma: "Farmacêutico",
      chemical: "Química",
      metallurgical: "Metalúrgico",
      automotive: "Automotivo",
      packaging: "Embalagens e Contêineres",
      building: "Materiais de Construção",
      industry4i: "INDÚSTRIA 4.0:",
      futureishere: "O FUTURO ESTÁ AQUI",
      customers: "+98 CLIENTES",
      countries: "+18 PAÍSES",
      partners: "+10 PARCEIROS Y REVENDEDORES",
      roi: "RETORNO DO INVESTIMENTO < 7 MESES",
      newprojects: "236% PROJETOS PERSONALIZÁVEIS",
      actualresults: "Resultados reais",
      whatclientssay: "O QUE DIZEM NOSSOS CLIENTES",
      quote1: "OEEasy é um antes e um depois. Não vejo a possibilidade de voltar a fazer as coisas como fazíamos antes.",
      quote2: "Com a implementação do OEEasy, pudemos começar a obter dados diretamente das equipes. Isso nos permitiu criar painéis de controle que fornecem informações, possibilitando uma análise mais profunda.",
      quote3: "Com a implementação do sistema, obtivemos uma compreensão real das oportunidades de aumentar a produção.",
      quote1author: "Andrés Bodoira, Gerente de Operações.",
      quote2author: "Gonzalo Marizcurena, Diretor de Embalagens.",
      quote3author: "Germán Sandrigo, Gerente de Fábrica.",
      checknews: "Casos de sucesso"
    }
  }

  private altTexts = {
    en: {
      manufacturing: 'iiot manufacturing',
      food: 'iot for food processing',
      pharma: 'pharmaceutical manufacturing',
      chemical: 'chemical industry',
      metal: 'metallurgical industry',
      auto: 'automotive industry',
      packaging: 'container and packaging',
      building: 'building materials industry',
      customer: 'our customers',
      countries: '+18 countries',
      partners: 'technology resellers',
      roi: 'roi return on investment',
      projects: 'new projects',
      testimonial: 'testimonial'
    },
    es: {
      manufacturing: 'manufactura iot',
      food: 'iot en alimentos',
      pharma: 'manufactura en farmaceuticas',
      chemical: 'industria quimica',
      metal: 'industria metalurgica',
      auto: 'industria automotriz',
      packaging: 'container y packaging',
      building: 'industria constructora',
      customer: 'nuestros clientes',
      countries: '+18 países',
      partners: 'distribuidores digitales',
      roi: 'retorno de inversion',
      projects: 'nuevos proyectos',
      testimonial: 'testimonios'
    },
    pt: {
      manufacturing: 'Fabricação de IoT',
      food: 'IoT em alimentos',
      pharma: 'fabricação farmacêutica',
      chemical: 'indústria química',
      metal: 'indústria metalúrgica',
      auto: 'indústria automotiva',
      packaging: 'recipiente e embalagem',
      building: 'indústria de construção',
      customer: 'nossos clientes',
      countries: '+18 países',
      partners: 'distribuidores digitais',
      roi: 'Retorno do investimento',
      projects: 'novos projetos',
      testimonial: 'depoimentos'
    }
  }
  private links = {
    en: {
      successstories: "https://landing.4iplatform.com/success-stories"
    },
    es: {
      successstories: "https://landing.4iplatform.com/casos-de-exito"
    },
    pt: {
      successstories: "https://landing.4iplatform.com/pt-br/histórias-de-sucesso"
    }
  }

  componentDidRender() {
    this.showSlides(this.slideIndex);
  }
  // Next/previous controls
  plusSlides(n) {
    this.showSlides(this.slideIndex += n);
  }

  // Thumbnail image controls
  currentSlide(n) {
    this.showSlides(this.slideIndex = n);
  }
  showSlides(n) {
    try {

      var i;
      var slides = this.use_element.querySelectorAll(".mySlides");

      if (n > slides.length) { this.slideIndex = 1 }
      if (n < 1) { this.slideIndex = slides.length }
      for (i = 0; i < slides.length; i++) {
        let element = slides[i] as HTMLElement
        element.classList.contains('fade') ? element.classList.remove('fade') : null;
        element.style.visibility = "hidden";
      }
      let slidesless1 = slides[this.slideIndex - 1] as HTMLElement
      slidesless1.classList.add('fade');
      slidesless1.style.visibility = "visible";
    } catch (e) {
      console.log("show slides error ", e);
    }

  }

  displayModal(modalcontent: string) {

    let modalEl = document.querySelector('modal-component');
    if (modalEl) {
      modalEl.remove();
    }
    const modal: HTMLModalComponentElement = document.createElement('modal-component');
    modal.visible = true;
    modal.modallang = this.casesLang;
    modal.content = modalcontent;
    document.body.append(modal);
  }

  openForm() {

    let modalEl = document.querySelector('contact-modal');
    if (modalEl) {
      modalEl.remove();
    }
    const modal: any = document.createElement('contact-modal');
    modal.visible = true;
    modal.language = this.casesLang;
    document.body.append(modal);
  }
  render() {
    return (
      <Host>
        <div class="use-cases-container in-down">
          <div class={{ 'map': true, [`${this.casesLang}`]: true }}>
            <h1 class="map-text" >{this.dictionary[this.casesLang].title[1]}</h1>
            <h1 class="map-text">{this.dictionary[this.casesLang].title[2]}</h1>
            <h1 class="map-text" >{this.dictionary[this.casesLang].title[3]}</h1>
          </div>
          <div id="industries">
            <div class="industries-grid">
              <div class="industries-title">
                <h5>{this.dictionary[this.casesLang].differentindustries}</h5>
                <h4>{this.dictionary[this.casesLang].anytype}</h4>
              </div>
              <div class="industries-item manufacturing">
                <img class="industries-img" src="/assets/icons/SVG/iiot-manufacturing-icon.svg" alt={this.altTexts[this.casesLang].manufacturing} />
                <h5>{this.dictionary[this.casesLang].manufacturing}</h5>
              </div>
              <div class="industries-item food">
                <img class="industries-img" src="/assets/icons/SVG/iot-for-food-proccessing-icon.svg" alt={this.altTexts[this.casesLang].food} />
                <h5>{this.dictionary[this.casesLang].food}</h5>
              </div>
              <div class="industries-item pharma">
                <img class="industries-img" src="/assets/icons/SVG/pharmaceutical-manufacturing-icon.svg" alt={this.altTexts[this.casesLang].pharma} />
                <h5>{this.dictionary[this.casesLang].pharma}</h5>
              </div>
              <div class="industries-item chemical">
                <img class="industries-img" src="/assets/icons/SVG/chemical-industry-icon.svg" alt={this.altTexts[this.casesLang].chemical} />
                <h5>{this.dictionary[this.casesLang].chemical}</h5>
              </div>
              <div class="industries-item metal">
                <img class="industries-img" src="/assets/icons/SVG/metallurgical-industry-icon.svg" alt={this.altTexts[this.casesLang].metal} />
                <h5>{this.dictionary[this.casesLang].metallurgical}</h5>
              </div>
              <div class="industries-item auto">
                <img class="industries-img" src="/assets/icons/SVG/automotive-industry-icon.svg" alt={this.altTexts[this.casesLang].auto} />
                <h5>{this.dictionary[this.casesLang].automotive}</h5>
              </div>
              <div class="industries-item pack">
                <img class="industries-img" src="/assets/icons/SVG/contrainer-and-packaging-icon.svg" alt={this.altTexts[this.casesLang].packaging} />
                <h5>{this.dictionary[this.casesLang].packaging}</h5>
              </div>
              <div class="industries-item build">
                <img class="industries-img" src="/assets/icons/SVG/building-materials-industry-icon.svg" alt={this.altTexts[this.casesLang].building} />
                <h5>{this.dictionary[this.casesLang].building}</h5>
              </div>
            </div>
          </div>
          <div id="industries-future">
            <div class="industries-future-title">
              <h5>4i Platform</h5>
              <h4>{this.dictionary[this.casesLang].industry4i}
                <br /> {this.dictionary[this.casesLang].futureishere}</h4>
            </div>
            <div class="industries-future-item-container">
              <div class="industries-future-item">
                <img src="/assets/icons/SVG/our-customers-upgrade-services.svg" alt={this.altTexts[this.casesLang].customer} />
                <div>{this.dictionary[this.casesLang].customers}</div>
              </div>
              <div class="industries-future-item">
                <img src="/assets/icons/SVG/bases-in-12-countries.svg" alt={this.altTexts[this.casesLang].countries} />
                <div>{this.dictionary[this.casesLang].countries}</div>
              </div>
              <div class="industries-future-item">
                <img src="/assets/icons/SVG/technology-resellers-and-partners.svg" alt={this.altTexts[this.casesLang].partners} />
                <div>{this.dictionary[this.casesLang].partners}</div>
              </div>
              <div class="industries-future-item">
                <img src="/assets/icons/SVG/roi-return-on-investment-in-less-than-seven-months.svg" alt={this.altTexts[this.casesLang].roi} />
                <div>{this.dictionary[this.casesLang].roi}</div>
              </div>
              <div class="industries-future-item">
                <img src="/assets/icons/SVG/236-new-projects.svg" alt={this.altTexts[this.casesLang].projects} />
                <div>{this.dictionary[this.casesLang].newprojects}</div>
              </div>
            </div>
          </div>
          <div id="testimonials">
            <div class="testimonial-grid">
              <div class="testimonial-boss">
                <picture class="testimonialpic">
                  <source
                    srcSet="/assets/powerful-testimonial-1.png"
                    media="(max-width: 767px)"
                  />
                  <img
                    src="/assets/powerful-testimonial.png"
                    alt={this.altTexts[this.casesLang].testimonial}
                  />
                </picture>
              </div>
              <div class="testmionial-results">
                <div class="testimonial-title">
                  <h5>{this.dictionary[this.casesLang].actualresults}</h5>
                  <h4>{this.dictionary[this.casesLang].whatclientssay}</h4>
                </div>
                <div class="testimonial-slides">
                  <div class="testimonial-buttons">
                    <a onClick={() => this.plusSlides(-1)}>
                      <img src="/assets/icons/SVG/Icono-ArrowBack.svg" alt="arrow back" />
                    </a>
                    <div class="testimonial-title-2">
                      <h5>{this.dictionary[this.casesLang].actualresults}</h5>
                      <h4>{this.dictionary[this.casesLang].whatclientssay}</h4>
                    </div>
                    <a onClick={() => this.plusSlides(1)}>
                      <img src="/assets/icons/SVG/Icono-ArrowFront.svg" alt="arrow front" />
                    </a>
                  </div>
                  <div class="slideshow-container">
                    <div class="mySlides fade">
                      <div class="quote">
                        {this.dictionary[this.casesLang].quote1}
                        <br />
                        <b class="name"> - {this.dictionary[this.casesLang].quote1author}</b>
                      </div>
                    </div>

                    <div class="mySlides fade">
                      <div class="quote">
                        {this.dictionary[this.casesLang].quote2}
                        <br />
                        <b class="name"> - {this.dictionary[this.casesLang].quote2author}</b>
                      </div>
                    </div>

                    <div class="mySlides fade">
                      <div class="quote">
                        {this.dictionary[this.casesLang].quote3}
                        <br />
                        <b class="name"> - {this.dictionary[this.casesLang].quote3author}</b>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="content-paragraph">
                  <p>
                    Our team has more than 20 years of experience providing industrial IOT and automation solutions. We have a deep insight into the industry and since 2014 we’ve been focusing on data analytics for manufacturing companies.
                  </p>
                  <p>
                    4i Platform creates a smooth path to smart manufacturing and leads the digital transformation of your company's productive process using 4i Technology. Our revolutionary & straightforward IIoT tools for Industry 4.0 will help you to get full insight of your plant processes and monitor your equipment in real time.
                  </p>
                  <p>
                    Our mission is to provide our customers a full understanding of their processes, delivering not only tools, but solutions. Our team of highly specialized engineers is focused on developing technologies adapted to the modern era that will help you analyze data and control the efficiency of your processes.
                  </p>
                  <p>
                    We provide hardware, software and cloud services to acquire, store and display data from your production lines in order to increase the performance of your plant. Easy installation at low cost and our team of experts we'll pin-point where you should pay attention.
                  </p>
                  <p>
                    4i Platform is establishing a footprint around the globe and offers IIOT solutions for small and large scale industries. Our products and services can be adapted for any type of industry: manufacturing, pharmaceutical, metallurgical, packaging and containers, food and beverage, chemical, automotive and construction.
                  </p>
                  <p>
                    As regards our future plans, we want our users to have access to unlimited data information and extensive analysis of disaggregated data. Our aim is to be able to cross-correlate data from multiple industries, regions and products.
                  </p>
                </div>

                <div class="go-to-news">
                  <a href={this.links[this.casesLang].successstories} class="go-to-news-a" target='_blank'>
                    {this.dictionary[this.casesLang].checknews}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <footer-component _lang={this.casesLang}>
        </footer-component>
      </Host>
    );
  }

}
