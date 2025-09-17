import { Component, Host, h, Prop } from '@stencil/core';

@Component({
  tag: 'tools-4i',
  styleUrl: 'tools-4i.css',
  // shadow: true,
})
export class Tools4i {
  @Prop() toolsLang: string = "en" || "es" || "pt";

  private dictionary = {
    en: {
      contactourexperts: 'CONTACT OUR EXPERTS',
      scheduledemo : 'SCHEDULE A DEMO',
      bannertitle: "4i TOOLS",
      bannersubtitle: "With our development tools, you can enhance and customize your user experience: Mimic Builder, Logic Builder, Dashboard Builder, RT Data Exporter and API Method.",
      mimicbuilder: "MIMIC BUILDER",
      mimicbuildertitle: "CREATE AND SHARE REALTIME SCREENS",
      mimicbuilderinfo: "Graphical tool used to create screens, mimics and dashboards that can be shared via the web with many users. The module allows the use of HTML5, CSS3 and Javascript to create a modern animated screen.",
      rtdatatitle: "UPLOAD THE INTERNAL REALTIME DATA",
      rtdatainfo: "This module allows you to extract real-time data from the acquisition system to an existing relational database. This allows the use of our platform as a local data acquisition, storage and forwarding service.",
      apimethodtitle: "CONNECTION TO MANAGEMENT SYSTEMS",
      apimethodinfo: "Through APIs, you can integrate your ERP or other existing plant software with our platform.",
      eventbuildertitle: "APPLY LOGICAL DETECTION OF YOUR DATA",
      eventbuilderinfo: "This module allows the programming of algorithms and rules using existing tag database as inputs, also enables the creation of new tags and the detection of custom events.",
      reportbuildertitle: "PERSONALIZATION OF REPORTS AND GRAPHS",
      reportbuilderinfo: "You will be able to integrate your data in a dynamic and customized way, through reports and reports tailored to your requirements."
    },
    es: {
      contactourexperts: 'CONTACTE A NUESTROS EXPERTOS',
      scheduledemo : 'AGENDE SU DEMO',
      bannertitle: "HERRAMIENTAS 4i",
      bannersubtitle: "Con nuestras herramientas de desarrollo, podrá mejorar y personalizar su experiencia de usuario: Mimic Builder, Logic Builder, Dashboard Builder, RT Data Exporter y API Method.",
      mimicbuilder: "MIMIC BUILDER",
      mimicbuildertitle: "CREE Y COMPARTA SUS DATOS EN TIEMPO REAL",
      mimicbuilderinfo: "Herramienta gráfica utilizada para crear pantallas, mímicos y tableros de comando que se pueden compartir vía web con los usuarios. El módulo permite el uso de HTML5, CSS3 y Javascript para crear una pantalla moderna.",
      rtdatatitle: "CONEXIÓN A OTRAS BASES DE DATOS",
      rtdatainfo: "Este módulo permite extraer los datos en tiempo real del sistema de adquisición a una base de datos relacional existente. Esto permite el uso de nuestra plataforma como un servicio local de adquisición, almacenamiento y reenvío de la información.",
      apimethodtitle: "CONEXIÓN A SISTEMAS DE GESTIÓN",
      apimethodinfo: "A través de APIs, podrá integrar su ERP u otro software existente en planta con nuestra plataforma.",
      eventbuildertitle: "APLICAR DETECCIÓN LÓGICA DE SUS DATOS",
      eventbuilderinfo: "Este módulo permite la programación de algoritmos y reglas utilizando la base de datos de etiquetas existente como entradas. También permite la creación de etiquetas de noticias y la detección de eventos personalizados.",
      reportbuildertitle: "PERSONALIZACIÓN DE INFORMES Y GRÁFICOS",
      reportbuilderinfo: "Podrá integrar sus datos de forma dinámica y personalizada, por medio de reportes e informes adaptados a sus requerimientos."
    },
    pt: {
      contactourexperts: 'ENTRE EM CONTATO COM NOSSOS ESPECIALISTAS',
      scheduledemo : 'AGENDE UMA DEMONSTRAÇÃO',
      bannertitle: "FERRAMENTAS DA 4i",
      bannersubtitle: "Com nossas ferramentas de desenvolvimento, você pode aprimorar e personalizar a experiência do usuário: Mimic Builder, Logic Builder, Dashboard Builder, RT Data Exporter e API Method.",
      mimicbuilder: "MIMIC BUILDER",
      mimicbuildertitle: "CRIE E COMPARTILHE SEUS DADOS EM TEMPO REAL",
      mimicbuilderinfo: "Ferramenta gráfica usada para criar telas, mímicas e painéis que podem ser compartilhados via Web com muitos usuários. O módulo permite o uso de HTML5, CSS3 e Javascript para criar uma tela animada moderna.",
      rtdatatitle: "CONEXÃO COM OUTRAS BASES DE DADOS",
      rtdatainfo: "Esse módulo permite que os dados em tempo real sejam extraídos do sistema de aquisição para um banco de dados relacional existente. Isso permite o uso de nossa plataforma como um serviço local de aquisição, armazenamento e encaminhamento de dados.",
      apimethodtitle: "CONEXÃO COM SISTEMAS DE GESTÃO",
      apimethodinfo: "Por meio de APIs, você pode integrar seu ERP ou outro software de fábrica existente à nossa plataforma.",
      eventbuildertitle: "APLIQUE A LÓGICA DE DETECÇÃO AOS SEUS DADOS",
      eventbuilderinfo: "Esse módulo permite a programação de algoritmos e regras usando o banco de dados de tags existentes como entradas, além de permitir a criação de novas tags e a detecção de eventos personalizados.",
      reportbuildertitle: "PERSONALIZAÇÃO DE RELATÓRIOS E GRÁFICOS",
      reportbuilderinfo: "Você poderá integrar seus dados de forma dinâmica e personalizada, por meio de relatórios e gráficos adaptados às suas necessidades."
    }
  }

  private altTexts = {
    en: {
      mimic: 'visual factory',
      rtdata: 'real time data',
      eventb: 'tag database',
      reportb: 'olap reports'
    },
    es: {
      mimic: 'fabricacion inteligente',
      rtdata: 'data en tiempo real',
      eventb: 'etiqueta de datos',
      reportb: 'reportes olap'
    },
    pt: {
      mimic: 'fabricação inteligente',
      rtdata: 'dados em tempo real',
      eventb: 'etiqueta de datos',
      reportb: 'reportes olap'
    }
  }
  openForm() {
    let modalEl = document.querySelector('contact-modal');
    if (modalEl) {
      modalEl.remove();
    }
    const modal: any = document.createElement('contact-modal');
    modal.visible = true;
    modal.language = this.toolsLang;
    document.body.append(modal);
  }
  render() {
    return (
      <Host>
        <products-banner
          page="tools"
          main_title={this.dictionary[this.toolsLang].bannertitle} text={this.dictionary[this.toolsLang].bannersubtitle}
        ></products-banner>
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

        <landing-info background="dotted-bg" switch_color={true}
          _title={this.dictionary[this.toolsLang].mimicbuildertitle} subtitle={this.dictionary[this.toolsLang].mimicbuilder}>
          <div slot="item-start" class="grid">
            <img class="product" src="/assets/visual-factory-and-mimic-builder-tool.png" alt={this.altTexts[this.toolsLang].mimic} />
          </div>
          <div slot="item-end">
            <h5>{this.dictionary[this.toolsLang].mimicbuilder}</h5>
            <h4>{this.dictionary[this.toolsLang].mimicbuildertitle}</h4>
            <p>{this.dictionary[this.toolsLang].mimicbuilderinfo}</p>
          </div>
        </landing-info>
        <landing-info background="gray-bg" switch_color={true} switch_order={true} _title={this.dictionary[this.toolsLang].eventbuildertitle} subtitle="LOGIC BUILDER">
          <div slot="item-end" class="grid">
            <img class="product" src="/assets/tag-database-and-event-builder-tool.png" alt={this.altTexts[this.toolsLang].eventb} />
          </div>
          <div slot="item-start">
            <h5>LOGIC BUILDER</h5>
            <h4>{this.dictionary[this.toolsLang].eventbuildertitle}</h4>
            <p>{this.dictionary[this.toolsLang].eventbuilderinfo}</p>
          </div>
        </landing-info>
        <landing-info background="dotted-bg" switch_color={true} _title={this.dictionary[this.toolsLang].reportbuildertitle} subtitle="DASHBOARD BUILDER">
          <div slot="item-start" class="grid">
            <img class="product" src="/assets/olap-report-builder-tool.png" alt={this.altTexts[this.toolsLang].reportb} />
          </div>
          <div slot="item-end">
            <h5>DASHBOARD BUILDER</h5>
            <h4>{this.dictionary[this.toolsLang].reportbuildertitle}</h4>
            <p>{this.dictionary[this.toolsLang].reportbuilderinfo}</p>
          </div>
        </landing-info>
        <landing-info background="gray-bg" switch_color={true} switch_order={true} _title={this.dictionary[this.toolsLang].rtdatatitle} subtitle="RT DATA EXPORTER">
          <div slot="item-end" class="grid">
            <img class="product" src="/assets/real-time-data-exporter-tool.png" alt={this.altTexts[this.toolsLang].rtdata} />
          </div>
          <div slot="item-start">
            <h5>RT DATA EXPORTER</h5>
            <h4>{this.dictionary[this.toolsLang].rtdatatitle}</h4>
            <p>{this.dictionary[this.toolsLang].rtdatainfo}</p>
          </div>
        </landing-info>

        <landing-info background="dotted-bg" switch_color={true} _title={this.dictionary[this.toolsLang].apimethodtitle} subtitle="API METHOD">
          <div slot="item-start" class="grid">
            <img class="product" src="/assets/api-method.png" alt={this.altTexts[this.toolsLang].eventb} />
          </div>
          <div slot="item-end">
            <h5>API METHOD</h5>
            <h4>{this.dictionary[this.toolsLang].apimethodtitle}</h4>
            <p>{this.dictionary[this.toolsLang].apimethodinfo}</p>
          </div>
        </landing-info>

        <section class="info" style={{margin: '3.5rem 0' }}>
          <h4 style={{textAlign: 'center'}}>{this.dictionary[this.toolsLang].contactourexperts}</h4>
          {
          this.toolsLang == 'en' ?
            <div class="demo-button" onClick={() => this.openForm()}>{this.dictionary[this.toolsLang].scheduledemo}</div>
            :
            <div class="demo-button">
              <a target='_blank' href='https://meetings.hubspot.com/julian-emanuel/julian-emanueldemo-4i-oeeasy?uuid=d590351f-43a8-440b-8f3f-60268f318d9d'>
                <div class="">{this.dictionary[this.toolsLang].scheduledemo}</div>
              </a>
            </div>
        }
        </section>
        <footer-component _lang={this.toolsLang}>
        </footer-component>
      </Host>
    );
  }

}
