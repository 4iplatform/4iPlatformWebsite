import { Component, h, Element, Prop, Host } from '@stencil/core';
// import {ModalComponent} from '../modal-component/modal-component'



@Component({
  tag: 'app-home',
  styleUrl: 'app-home.css',
  // shadow: true,
})
export class AppHome {
  @Prop() _homelang: string = "en" || "es" || "pt";
  @Prop() _route: string;
  @Element() element: HTMLElement;
  private dictionary = {
    en: {
      title1: "MANUFACTURING",
      title2: "MADE SMARTER",
      subtitle1: "We lead Industry 4.0 technologies to",
      subtitle2: "improve the productivity of your operations",
      learnmore: "Learn more",
      whoweare: "Who we are",
      dataexperts: "INDUSTRY DATA EXPERTS",
      ourteam: "WHO WE ARE",
      whatwedo: "What we do",
      leadtransformations: "WE LEAD DIGITAL TRANSFORMATION",
      ourproducts: "Our Products",
      howwedoit: "How we do it",
      newgold: "DATA IS THE NEW GOLD",
      talktoexperts: "BOOK A DEMO",
      increaseproductivity: "3 STEPS TO INCREASE PRODUCTIVITY",
      datacollection: "Data Collection",
      datacollectionbutton: "DATA COLLECTION PRODUCTS",
      dataprocessing: "Data Processing",
      dataprocessingbutton: "DATA PROCESSING PRODUCTS",
      dataapplications: "Data Visualization",
      dataapplicationsbutton: "DATA APPLICATIONS PRODUCTS",
      products: "products",
      easyconnection: "Easy connection to PLC and instruments.",
      learnmore2: "Learn More",
      localandcloud: "Cloud Server.",
      datacollectioncard: "Capture data from your equipment in real time by means of our DOT and DASH modules, or by direct connection to your existing PLCs.",
      dataprocessingcard: "The acquired information is securely sent to our cloud servers (SaaS). We offer solutions according to your requirements (e.g. on-premise).",
      dataapplicationscard: "Our modules unlock the potential of your processes, boosting your operations. You can optimize the efficiency, quality, maintenance and logistics of your plant, simply and cost-effectively.",
      iiotadvantages: "Advantages of IoT Tools",
      realtime: "24/7 REALTIME",
      processmonitoring: "PROCESS MONITORING",
      remotemonitoring: "REMOTE MONITORING",
      easytoinstall: "EASY TO INSTALL",
      saas: "SOFTWARE AS A SERVICE",
      multiplatform: "MULTIPLATFORM",
      casesbutton: "USE CASES",
      whowearetext: <p>Our team has more than twenty years of experience offering <b>automation and industrial technology solutions</b>. We have a deep knowledge of the industry, and since 2014 we have specialized in <b>data analysis for manufacturing</b> companies. We are made up of a group of highly specialized engineers, dedicated to the development of technologies adapted to the demands of the modern era. Our mission is to provide our clients with a comprehensive understanding of their production processes, offering not only tools, but <b>Industry 4.0</b> solutions.</p>
      , whatwedotext: <p><b>4i Platform</b> guides companies towards smart manufacturing in an agile and efficient way. We accompany companies in their digital transformation process to boost their plant productivity through the adoption of <b>IIoT Solutions</b>. Our platform provides a comprehensive view of your plant processes and enables real-time monitoring of all equipment 24/7 in real time.</p>
      , howwedoittext: <p>Our platform, through hardware components, software and cloud services, allows you to <b>acquire, store and visualize</b> production data efficiently. We offer a complete range of technological solutions designed to facilitate data management in your production processes.</p>
      , _4iApps: "4i Solutions."
      , someclients: "SOME OF OUR CLIENTS"
    },
    es: {
      title1: "FABRICACIÓN",
      title2: "INTELIGENTE",
      subtitle1: "Tecnología líder en la industria 4.0 para",
      subtitle2: "aumentar la productividad de sus operaciones",
      learnmore: "Leer más",
      whoweare: "Quiénes somos",
      ourteam: "NUESTRO EQUIPO",
      dataexperts: "EXPERTOS DE LA INDUSTRIA 4.0",
      whatwedo: "Qué hacemos",
      leadtransformations: "LÍDERES EN LA TRANSFORMACIÓN DIGITAL",
      ourproducts: "Nuestros productos",
      howwedoit: "Cómo lo hacemos",
      newgold: "SIN DATOS, NO HAY INFORMACIÓN",
      talktoexperts: "AGENDE SU DEMO",
      increaseproductivity: "3 PASOS PARA AUMENTAR LA PRODUCTIVIDAD EN PLANTA",
      datacollection: "Adquisición de datos",
      datacollectionbutton: "VER PRODUCTOS",
      dataprocessing: "Procesamiento de datos",
      dataprocessingbutton: "VER PRODUCTOS",
      dataapplications: "Visualización de datos",
      dataapplicationsbutton: "VER PRODUCTOS",
      products: "productos",
      easyconnection: "Fácil conexión a PLCs, controladores e instrumentos.",
      learnmore2: "Conocer más",
      localandcloud: "Servidor en la nube.",
      datacollectioncard: "Capture los datos de sus equipos en tiempo real por medio de nuestros módulos DOT y DASH, o por conexión directa a sus PLCs existentes.",
      dataprocessingcard: "La información adquirida es enviada en forma segura a nuestros servidores en la nube (SaaS). Ofrecemos soluciones de acuerdo con sus requerimientos (ej: On-premise).",
      dataapplicationscard: "Nuestros módulos permiten desbloquear el potencial de sus procesos, impulsando sus operaciones. Podrá optimizar la eficiencia, calidad, mantenimiento y logística de su planta, de forma sencilla y económica.",

      iiotadvantages: "Ventajas de las herramientas IoT",
      realtime: "MONITOREO EN TIEMPO",
      processmonitoring: "REAL 24/7",
      remotemonitoring: "SUPERVISIÓN REMOTA",
      easytoinstall: "FÁCIL DE INSTALAR",
      saas: "SOFTWARE AS A SERVICE",
      multiplatform: "MULTIPLATFORMA",
      casesbutton: "NUESTROS CASOS",
      whowearetext: <p>Nuestro equipo cuenta con más de veinte años de experiencia ofreciendo <b>soluciones de automatización y tecnología industrial</b>. Poseemos un profundo conocimiento del sector, y desde el año 2014 nos hemos especializado en el <b>análisis de datos</b> para empresas manufactureras. Estamos conformados por un grupo de <b>ingenieros</b> altamente especializados, dedicados al desarrollo de tecnologías adaptadas a las demandas de la era moderna. <b>Nuestra misión</b> es proporcionar a nuestros clientes una comprensión exhaustiva de sus procesos de producción, ofreciendo no solo herramientas, sino soluciones de la <b>Industria 4.0</b>.</p>,
      whatwedotext: <p><b>4i Platform</b> guía a las compañías hacia la <b>fabricación inteligente</b> de manera ágil y eficiente. Acompañamos a las empresas en su proceso de transformación digital para potenciar su productividad en planta mediante la adopción de <b>Soluciones IoT</b>. Nuestra plataforma proporciona una visión integral de los procesos de su planta y permite el control en tiempo real de todos los equipos 24/7 en tiempo real.</p>
      ,
      howwedoittext: <p>Nuestra plataforma, por medio de componentes de hardware, software y servicios en la nube, permite <b>adquirir, almacenar y visualizar</b> datos de producción de manera eficiente. Ofrecemos una gama completa de soluciones tecnológicas diseñadas para facilitar la gestión de datos en sus procesos de producción.</p>
      , _4iApps: "4i Soluciones."
      , someclients: "ALGUNOS DE NUESTROS CLIENTES"
    }
    ,
    pt: {
      title1: "FABRICAÇÃO",
      title2: "INTELIGENTE",
      subtitle1: "Tecnologia líder do Indústria 4.0 para",
      subtitle2: "aumentar a produtividade de suas operações",
      learnmore: "Leia mais",
      whoweare: "Sobre nós",
      ourteam: "QUEM SOMOS",
      dataexperts: "ESPECIALISTAS EM INDÚSTRIA 4.0",
      whatwedo: "O que fazemos",
      leadtransformations: "LÍDERES EM TRANSFORMAÇÃO DIGITAL",
      ourproducts: "Nossos produtos",
      howwedoit: "Como fazemos",
      newgold: "SEM DADOS, SEM INFORMAÇÃO",
      talktoexperts: "AGENDE SUA DEMO",
      increaseproductivity: "3 PASSOS PARA AUMENTAR A PRODUTIVIDADE",
      datacollection: "Aquisição de dados",
      datacollectionbutton: "VER PRODUTOS",
      dataprocessing: "Processamento de dados",
      dataprocessingbutton: "VER PRODUTOS",
      dataapplications: "Visualização de dados",
      dataapplicationsbutton: "VER PRODUTOS",
      products: "produtos",
      easyconnection: "Fácil conexão com CLPs, controladores e instrumentos.",
      learnmore2: "Saiba mais",
      localandcloud: "Servidor em nuvem.",
      datacollectioncard: "Capture dados de seu equipamento em tempo real por meio de nossos módulos DOT e DASH ou por conexão direta com seus CLPs existentes.",
      dataprocessingcard: "As informações adquiridas são enviadas de forma segura para nossos servidores em nuvem (SaaS). Oferecemos soluções de acordo com suas necessidades (por exemplo, On-premise).",
      dataapplicationscard: "Nossos módulos liberam o potencial de seus processos, impulsionando suas operações. Você pode otimizar a eficiência, a qualidade, a manutenção e a logística de sua fábrica, de forma simples e econômica.",

      iiotadvantages: "Vantagens das ferramentas de IoT",
      realtime: "MONITORAÇÃO EM TEMPO",
      processmonitoring: "REAL 24/7",
      remotemonitoring: "MONITORAÇÃO REMOTA",
      easytoinstall: "FÁCIL DE INSTALAR",
      saas: "SOFTWARE AS A SERVICE",
      multiplatform: "PLATAFORMA MÚLTIPLA",
      casesbutton: "NOSSOS CASOS DE USO",
      whowearetext: <p>Nossa equipe tem mais de vinte anos de experiência oferecendo <b>soluções de automação e tecnologia industrial</b>. Temos um conhecimento profundo do setor e, desde 2014, nos especializamos em <b>análise de dados</b> para empresas de manufatura. Somos um grupo de <b>engenheiros</b> altamente especializados, dedicados ao desenvolvimento de tecnologias adaptadas às demandas da era moderna. <b>Nossa missão</b> é proporcionar aos nossos clientes uma compreensão abrangente de seus processos de produção, oferecendo não apenas ferramentas, mas também soluções do <b>Indústria 4.0.</b></p>
      , whatwedotext: <p><b>4i Platform</b> orienta as empresas em direção à <b>manufatura inteligente</b> de forma ágil e eficiente. Acompanhamos as empresas em seu processo de transformação digital para aumentar a produtividade de suas fábricas por meio da adoção de <b>Soluções IoT</b>. Nossa plataforma oferece uma visão abrangente dos processos de sua fábrica e permite o monitoramento em tempo real de todos os equipamentos, 24/7 em tempo real.</p>
      , howwedoittext: <p>Nossa plataforma, por meio de componentes de hardware, software e serviços em nuvem, permite que você <b>adquira, armazene e visualize</b> dados de produção com eficiência. Oferecemos uma linha completa de soluções tecnológicas projetadas para facilitar o gerenciamento de dados em seus processos de produção.</p>
      , _4iApps: "Soluções 4i."
      , someclients: "ALGUMOS DE NOSSA CLIENTES"
    }
  }

  private altTexts = {
    en: {
      whoweare: 'industrial iot',
      whatwedo: 'Two workers in a factory, dressed in yellow safety vests and white hard hats, reviewing information on a tablet. They are surrounded by industrial machinery.',
      howwedoit: "code background with orange alphanumeric characters on a black background, accompanied by a white box in the lower right corner with three orange check icons and the texts 'HARDWARE', 'SOFTWARE' and 'CLOUD SERVICES'",
      remotemonitoring: 'manufacturing analytics software',
      easytoinstall: 'intelligent manufacturing',
      saas: 'saas',
      multiplatform: 'intelligent manufacturing solutions',
      improving: 'improving manufacturing efficiency'
    },
    es: {
      whoweare: 'industria 4.0',
      whatwedo: 'Dos trabajadores en una fábrica, vestidos con chalecos de seguridad amarillos y cascos blancos, revisando información en una tableta. Están rodeados de maquinaria industrial.',
      howwedoit: "fondo de código con caracteres alfanuméricos de color naranja sobre un fondo negro, acompañado de un cuadro blanco en la esquina inferior derecha con tres íconos de verificación naranjas y los textos 'HARDWARE', 'SOFTWARE' y 'SERVICIOS EN LA NUBE'",
      remotemonitoring: 'software de manufactura',
      easytoinstall: 'manufactura inteligente',
      saas: 'saas',
      multiplatform: 'manufactura inteligente',
      improving: "Gráfico de estadísticas en un fondo azul con los siguientes textos: 'Después de 4 meses de implementación, gran cantidad de usuarios han mostrado en promedio: 24% de la mejora en la eficiencia global de los equipos (OEE). 16% de reducción de los defectos del producto. 10% de aumento en la producción. 12 puntos de aumento de la utilización de la mano de obra.'"
    }
    ,
    pt: {
      whoweare: 'indústria 4.0',
      whatwedo: 'Dois trabalhadores em uma fábrica, vestidos com coletes de segurança amarelos e capacetes brancos, analisando informações em um tablet. Eles estão cercados por maquinário industrial.',
      howwedoit: 'Fundo em código com caracteres alfanuméricos em laranja sobre um fundo preto, acompanhado de uma caixa branca no canto inferior direito com três ícones de verificação em laranja e os textos “HARDWARE”, “SOFTWARE” e “CLOUD SERVICES”',
      remotemonitoring: 'software de fabricação',
      easytoinstall: 'fabricação inteligente',
      saas: 'saas',
      multiplatform: 'fabricação inteligente',
      improving: 'Gráfico de estatísticas em um fundo azul com os seguintes textos: “Após 4 meses de implementação, um grande número de usuários demonstrou, em média: 24% de melhoria na eficiência geral do equipamento (OEE). Redução de 16% nos defeitos do produto. Aumento de 10% na produção. Aumento de 12 pontos na utilização da mão de obra.'
    }
  }

  private clientsList = [
    "adecoagro",
    "agrifirm",
    "aperam",
    "bago",
    "baliarda",
    "bardahl",
    "biogenesis-bago",
    "bodegas-norton",
    "cementos-progreso",
    "conaprole",
    "cowgirl-creamery",
    "diana",
    "farmaco-uruguayo",
    "galia",
    "golan",
    "grupo-penaflor",
    "jaboneria-wilson",
    "Just",
    "lasca",
    "Ledesma",
    "matthews",
    "pradecon",
    "reckitt",
    "sherwin-williams",
    "tata",
    "trivento",
    "unilever",
    "wega"
  ];


  componentWillLoad() {

  }



  scrollToAnchor(url) {
    let id = '#' + url;
    var element_to_scroll_to = this.element.querySelector(id);
    // element_to_scroll_to.scrollIntoView({ behavior: "smooth", block: "end", inline: "nearest" });
    element_to_scroll_to.scrollIntoView({ behavior: "smooth" });
  }

  displayModal(modalcontent: string) {
    // this.displayModalItem = true;
    let modalEl = document.querySelector('modal-component');
    if (modalEl) {
      modalEl.remove();
    }
    const modal: HTMLModalComponentElement = document.createElement('modal-component');
    modal.visible = true;
    modal.modallang = this._homelang;
    modal.content = modalcontent;
    document.body.append(modal);
  }

  openForm() {
    let modalEl = document.querySelector('contact-modal');
    if (modalEl) {
      modalEl.visible = true;
    } else {
      const modal: any = document.createElement('contact-modal');
      modal.visible = true;
      modal.language = this._homelang;
      document.body.append(modal);
    }

  }

  async componentDidLoad() {
    // const hs = new HubSpotClient({});
    // //you will need to change the below to match your portal ID and your form ID
    // const formFields = await hs.forms.getForm('a492c5c6-1dd4-48f5-b645-0474c8929a14')
    // console.log(formFields);

    let modalEl = document.querySelector('contact-modal');
    // if (modalEl) {
    //   modalEl.remove();
    // }
    if (!modalEl) {
      const modal: any = document.createElement('contact-modal');
      modal.visible = false;
      modal.language = this._homelang;
      document.body.append(modal);
    }
  }


  render() {
    return (
      <Host>
        <div class="app-home scroll-container">
          <div class="banner child in-down">
            <div>
              <div class="slogan ">
                <div class="highlight-blue highlight ">
                  <h1 class="">{this.dictionary[this._homelang].title1}</h1>
                </div>
                <div class="highlight-blue-2 highlight">
                  <h1 class="">{this.dictionary[this._homelang].title2}</h1>
                </div>
              </div>
              <div class="description">
                <div class="highlight-orange highlight">
                  <div>
                    {this.dictionary[this._homelang].subtitle1}
                  </div>
                </div>
                <div class="highlight-orange highlight">
                  <div>
                    {this.dictionary[this._homelang].subtitle2}
                  </div>
                </div>
              </div>
              <a onClick={() => this.scrollToAnchor('what-we-do')} class="learn-more button">
                <div>{this.dictionary[this._homelang].learnmore}</div>
              </a>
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

          <section class="clients-section">
            <div class="marquee">
              {[1, 2].map((copy) => (
                <div class="marquee-content" key={copy}>
                  {this.clientsList.map((client) => (
                    <div class="marquee-tag">
                      <picture>
                        <source type="image/webp" srcSet={`/assets/clients-logos/color/webp/${client}-small.webp`} media="(max-width: 767px)" />
                        <source type="image/jpg" srcSet={`/assets/clients-logos/color/${client}-small.png`} media="(max-width: 767px)" />
                        <source type="image/webp" srcSet={`/assets/clients-logos/color/webp/${client}.webp`} />
                        <source type="image/jpeg" srcSet={`/assets/clients-logos/color/${client}.png`} />
                        <img width="200" height="200" class="marquee-img" loading="lazy" src={`/assets/clients-logos/color/${client}.png`} alt={client} />
                      </picture>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </section>
          <section class="who-we-are landing-dotbg">
            <div class="landing-info-grid normal info">
              <div class="info landing-info-title" style={{ gridArea: 'title' }}>
                {/* <h5>{this.dictionary[this._homelang].whoweare}</h5> */}
                <h4>{this.dictionary[this._homelang].dataexperts}</h4>
              </div>
              <div class="landing-info-img" style={{ gridArea: 'image' }}>
                <picture>
                  <source type="image/webp" srcSet="/assets/industrial-iot-engineers-looking-at-computer-screen-s.webp" media="(max-width: 767px)" />
                  <source type="image/webp" srcSet="/assets/industrial-iot-engineers-looking-at-computer-screen.webp" />
                  <source type="image/jpeg" srcSet="/assets/industrial-iot-engineers-looking-at-computer-screen.jpg" />
                  <img width="608" height="401" loading="lazy" class="landing-info-img-img" src="/assets/industrial-iot-engineers-looking-at-computer-screen.jpg" alt={this.altTexts[this._homelang].whoweare} />
                </picture>
              </div>
              <div class="landing-info-text" style={{ gridArea: 'text' }}>
                {
                  this.dictionary[this._homelang].whowearetext
                }
              </div>
            </div>
          </section>
          <section id="what-we-do" class="what-we-do landing-graybg">
            <div class="landing-info-grid reverse info">
              <div class="info landing-info-title" style={{ gridArea: 'title' }}>
                <h5>{this.dictionary[this._homelang].whatwedo}</h5>
                <h4>{this.dictionary[this._homelang].leadtransformations}</h4>
              </div>
              <div class="landing-info-img" style={{ gridArea: 'image' }}>
                <picture>
                  <source type="image/webp" srcSet="/assets/factory-workers-s.webp" media="(max-width: 767px)" />
                  <source type="image/webp" srcSet="/assets/factory-workers.webp" />
                  <source type="image/png" srcSet="/assets/factory-workers.png" />
                  <img width="608" height="407" loading="lazy" class="landing-info-img-img" src="/assets/factory-workers.jpg" alt={this.altTexts[this._homelang].whatwedo} />
                </picture>
              </div>
              <div class="landing-info-text" style={{ gridArea: 'text' }}>
                {this.dictionary[this._homelang].whatwedotext}
              </div>
              {/* <div class="landing-info-button" style={{ gridArea: 'btn' }}>     <a onClick={() => this.scrollToAnchor('landing-our-products')} class="button orange">
                <div class="uppercase-text">{this.dictionary[this._homelang].ourproducts}</div>
              </a>
              </div> */}
              <div class="landing-info-button" style={{ gridArea: 'btn' }}>
                <stencil-route-link anchorClass='button orange'
                  url={this._route === '/' ? '/data-applications' : `/${this._homelang}/data-applications`}
                >
                  <div class="uppercase-text">{this.dictionary[this._homelang].ourproducts}</div>
                </stencil-route-link >
              </div>
            </div>
          </section>

          <section class="how-we-do-it landing-dotbg">
            <div class="landing-info-grid normal info">
              <div class="info landing-info-title" style={{ gridArea: 'title' }}>
                <h5>{this.dictionary[this._homelang].howwedoit}</h5>
                <h4>{this.dictionary[this._homelang].newgold}</h4>
              </div>
              <div class="landing-info-img" style={{ gridArea: 'image' }}>
                {this._homelang == "en" ?

                  <picture>
                    <source type="image/webp" srcSet="/assets/using-data-to-improve-operational-efficiency-s.webp" media="(max-width: 767px)" />
                    <source type="image/webp" srcSet="/assets/using-data-to-improve-operational-efficiency.webp" />
                    <source type="image/jpeg" srcSet="/assets/using-data-to-improve-operational-efficiency.png" />
                    <img width="661" height="480" loading="lazy" class="landing-info-img-img" src="/assets/using-data-to-improve-operational-efficiency.png" alt={this.altTexts[this._homelang].howwedoit} />
                  </picture>
                  :
                  <picture>
                    <source type="image/webp" srcSet={`/assets/using-data-to-improve-operational-efficiency-${this._homelang.toUpperCase()}.webp`} />
                    <source type="image/jpeg" srcSet={`/assets/using-data-to-improve-operational-efficiency-${this._homelang.toUpperCase()}.png`} />
                    <img width="661" height="480" loading="lazy" class="landing-info-img-img" src={`/assets/using-data-to-improve-operational-efficiency-${this._homelang.toUpperCase()}.png`} alt={this.altTexts[this._homelang].howwedoit} />
                  </picture>
                }
              </div>
              <div class="landing-info-text" style={{ gridArea: 'text' }}>
                {this.dictionary[this._homelang].howwedoittext}
              </div>
              <div class="landing-info-button" style={{ gridArea: 'btn' }}>
                <a target='_blank' href='https://4iplatform.com/meet' class="button orange">
                  <div class="uppercase-text">{this.dictionary[this._homelang].talktoexperts}</div>
                </a>
              </div>
            </div>
          </section>

          <section id="landing-our-products">
            <div class="info our-products-info">
              <h5 class="landing-cards-title">{this.dictionary[this._homelang].ourproducts}</h5>
              <h4 class="landing-cards-title">{this.dictionary[this._homelang].increaseproductivity}</h4>
            </div>
            <div class="landing-cards-container">

              <div id="data-collection-card" class="landing-card">
                <div class="landing-card-container">
                  <div class="landing-card-main-info">
                    <div class="card-main-info-title uppercase-text"><span class="card-main-info-number">1</span><span class="card-main-info-text uppercase-text"><span class="card-info-point">1. </span>{this.dictionary[this._homelang].datacollection}</span></div>
                    <div class="card-main-info-subtitle">
                      {this.dictionary[this._homelang].easyconnection}
                    </div>
                  </div>

                  <div class="landing-card-secondary-info">
                    <h4 class="uppercase-text">{this.dictionary[this._homelang].datacollection}</h4>
                    <h5>{this.dictionary[this._homelang].easyconnection}</h5>
                    <p>{this.dictionary[this._homelang].datacollectioncard}</p>
                  </div>
                </div>
                <div class="landing-card-button"><stencil-route-link url={this._route === '/' ? '/data-collection' : `/${this._homelang}/data-collection`} class="learn-more-card-button">{this.dictionary[this._homelang].learnmore2}<span style={{ display: 'none' }}>about data collection</span></stencil-route-link >
                  <stencil-route-link url={this._route === '/' ? '/data-collection' : `/${this._homelang}/data-collection`} class="large-text-card-button">{this.dictionary[this._homelang].datacollectionbutton}</stencil-route-link >
                </div></div>

              <div id="data-processing-card" class="landing-card">
                <div class="landing-card-container">
                  <div class="landing-card-main-info">
                    <div class="card-main-info-title"><span class="card-main-info-number">2</span><span class="card-main-info-text uppercase-text"><span class="card-info-point">2. </span>{this.dictionary[this._homelang].dataprocessing}</span></div>
                    <div class="card-main-info-subtitle">
                      {this.dictionary[this._homelang].localandcloud}
                    </div>
                  </div>


                  <div class="landing-card-secondary-info">
                    <h4 class="uppercase-text">{this.dictionary[this._homelang].dataprocessing}</h4>
                    <h5>{this.dictionary[this._homelang].localandcloud}</h5>
                    <p>{this.dictionary[this._homelang].dataprocessingcard}</p>
                  </div>
                </div>
                <div class="landing-card-button"><stencil-route-link url={this._route === '/' ? '/data-processing' : `/${this._homelang}/data-processing`}
                  class="learn-more-card-button">{this.dictionary[this._homelang].learnmore2}<span style={{ display: 'none' }}>about data processing</span></stencil-route-link >
                  <stencil-route-link url={this._route === '/' ? '/data-processing' : `/${this._homelang}/data-processing`} class="large-text-card-button uppercase-text">
                    {this.dictionary[this._homelang].dataprocessingbutton}
                  </stencil-route-link>
                </div>
              </div>

              <div id="data-applications-card" class="landing-card">
                <div class="landing-card-container">
                  <div class="landing-card-main-info">
                    <div class="card-main-info-title"><span class="card-main-info-number">3</span><span class="card-main-info-text uppercase-text"><span class="card-info-point">3. </span>{this.dictionary[this._homelang].dataapplications}</span></div>
                    <div class="card-main-info-subtitle">
                      <div class="primary-info-logos">
                        <img width="119" height="40" loading="lazy" class="card-logo oeeasy" src="/assets/Logos/oeeasy-logo-negative.png" alt="oee" />
                        <img width="88" height="40" loading="lazy" class="card-logo spc" src="/assets/Logos/spc-logo-negative.png" alt="spc" />
                        <img width="122" height="40" loading="lazy" class="card-logo cenergy" src="/assets/Logos/cenergy-logo-negative.png" alt="cenergy" />
                        <img width="79" height="40" loading="lazy" class="card-logo elt" src="/assets/Logos/elt-logo-negative.png" alt="elt" />
                        <img width="79" height="40" loading="lazy" class="card-logo wms" src="/assets/Logos/wms-logo-negative.png" alt="wms" />
                      </div>
                    </div>
                  </div>

                  <div class="landing-card-secondary-info">
                    <h4 class="uppercase-text">{this.dictionary[this._homelang].dataapplications}</h4>
                    <h5>{this.dictionary[this._homelang]._4iApps}</h5>
                    <p style={{'margin-bottom': '4px'}}>{this.dictionary[this._homelang].dataapplicationscard}</p>
                    <div class="secondary-info-logos">
                      <img width="119" height="40" loading="lazy" class="card-logo oee" src="/assets/Logos/oeeasy-logo-negative.png" alt="oee" />
                      <img width="88" height="40" loading="lazy" class="card-logo spc" src="/assets/Logos/spc-logo-negative.png" alt="spc" />
                      <img width="122" height="40" loading="lazy" class="card-logo cenergy" src="/assets/Logos/cenergy-logo-negative.png" alt="cenergy" />
                      <img width="79" height="40" loading="lazy" class="card-logo elt" src="/assets/Logos/elt-logo-negative.png" alt="elt" />
                        <img width="79" height="40" loading="lazy" class="card-logo wms" src="/assets/Logos/wms-logo-negative.png" alt="wms" />
                    </div>
                  </div>
                </div>
                <div class="landing-card-button"><stencil-route-link url={this._route === '/' ? '/data-applications' : `/${this._homelang}/data-applications`}
                  class="learn-more-card-button">{this.dictionary[this._homelang].learnmore2}<span style={{ display: 'none' }}>about data applications</span></stencil-route-link >
                  <stencil-route-link url={this._route === '/' ? '/data-applications' : `/${this._homelang}/data-applications`} class="large-text-card-button uppercase-text">{this.dictionary[this._homelang].dataapplicationsbutton}</stencil-route-link >
                </div>
              </div>
            </div>
          </section>
          <div class="iiot-advantages">
            <div class="iiot-advantages-container">
              <div class="iiot-advantages-title">
                <h5>{this.dictionary[this._homelang].iiotadvantages}</h5>
                <h4>{this.dictionary[this._homelang].realtime} <br /> {this.dictionary[this._homelang].processmonitoring}</h4>
              </div>
              <div class="iiot-advantages-grid">
                <div class="iiot-adv-img">
                  {this._homelang == "en" ?
                    <picture>
                      <source type="image/webp"
                        srcSet="/assets/improving-maufacturing-efficiency-results.webp"
                        media="(max-width: 1023px)"
                      />
                      <source
                        type="image/png"
                        srcSet="/assets/improving-maufacturing-efficiency-results.png"
                        media="(max-width: 1023px)"
                      />
                      <source type="image/webp" srcSet="/assets/improving-maufacturing-efficiency-results-EN.webp" />
                      <source type="image/png" srcSet="/assets/improving-maufacturing-efficiency-results-EN.png" />
                      <img width="1372" height="952" loading="lazy" src="/assets/improving-maufacturing-efficiency-results-EN.png" alt={this.altTexts[this._homelang].improving} />
                    </picture>
                    : <picture>
                      <source type="image/webp" srcSet={`/assets/improving-maufacturing-efficiency-results-${this._homelang.toUpperCase()}.webp`} media="(max-width: 1023px)" />
                      <source type="image/png" srcSet={`/assets/improving-maufacturing-efficiency-results-${this._homelang.toUpperCase()}.png`} media="(max-width: 1023px)" />
                      <source type="image/webp" srcSet={`/assets/improving-maufacturing-efficiency-results-${this._homelang.toUpperCase()}-L.webp`} />
                      <source type="image/png" srcSet={`/assets/improving-maufacturing-efficiency-results-${this._homelang.toUpperCase()}-L.png`} />
                      <img width="1372" height="965" loading="lazy" src={`/assets/improving-maufacturing-efficiency-results-${this._homelang.toUpperCase()}-L.png`} alt={this.altTexts[this._homelang].improving} />
                    </picture>

                  }
                </div>
                <div class="iiot-adv-description">
                  <div class="adv-item">
                    <img width="100" height="100" loading="lazy" class="adv-item-img" src="/assets/icons/manufacturing-analytics-software-icon.png" alt={this.altTexts[this._homelang].remotemonitoring} />
                    <p class="adv-item-text">{this.dictionary[this._homelang].remotemonitoring}</p>
                  </div>
                  <div class="adv-item">
                    <img width="100" height="100" loading="lazy" class="adv-item-img" src="/assets/icons/intelligent-manufacturing-icon.png" alt={this.altTexts[this._homelang].easytoinstall} />
                    <p class="adv-item-text">{this.dictionary[this._homelang].easytoinstall}</p>
                  </div>
                  <div class="adv-item">
                    <img width="100" height="100" loading="lazy" class="adv-item-img" src="/assets/icons/software-as-a-service-icon.png" alt={this.altTexts[this._homelang].saas} />
                    <p class="adv-item-text">{this.dictionary[this._homelang].saas}</p>
                  </div>
                  <div class="adv-item">
                    <img width="100" height="100" loading="lazy" class="adv-item-img" src="/assets/icons/intelligent-manufacturing-solutions-hardware.png" alt={this.altTexts[this._homelang].multiplatform} />
                    <p class="adv-item-text">{this.dictionary[this._homelang].multiplatform}</p>
                  </div>
                </div>
                <div class="iiot-adv-button"><stencil-route-link style={{ display: 'flex' }} url={this._route === '/' ? '/use-cases' : `/${this._homelang}/use-cases`}>{this.dictionary[this._homelang].casesbutton}</stencil-route-link ></div>
              </div>
            </div>
          </div>
        </div>

        <footer-component _lang={this._homelang}>
        </footer-component></Host>
    );
  }
}
