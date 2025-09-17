import { Component, Host, h, Prop } from '@stencil/core';

@Component({
  tag: 'data-processing',
  styleUrl: 'data-processing.css',
  // shadow: true,
})
export class DataProcessing {
  @Prop() _procLang: string = "en" || "es" || "pt";
  @Prop() _route: string

  private dictionary = {
    en: {
      contactourexperts: 'CONTACT OUR EXPERTS',
      scheduledemo : 'SCHEDULE A DEMO',
      dataprocessing: "DATA PROCESSING",
      subtitle1: "",// "Cloud technology is the new future.",
      subtitle: "Our platform works under the SaaS model, processing data in the cloud and providing specific solutions for each type of industry.",
      iotbenefits: "Benefits of IoT Products",
      iotbenefitstitle: "The advancement of technology changed the way information is processed.",
      dataaccessibility: "DATA ACCESSIBILITY",
      dataaccessinfo: "Our platform stores the information captured from the machines in the cloud, allowing 24/7 access to the data from any device with an Internet connection. It does not require investment in infrastructure or maintenance by the client.",
      filesecurity: "FILE SECURITY",
      filesecurityinfo: "Security is an essential aspect for the company's information. Cloud storage is secure and ensures that information is available and protected at all times.",
      innovation: "INNOVATION",
      innovationinfo: <span>The digitization of data has become necessary for decision making, allowing companies and factories of all sizes to benefit from its advantages. With 4i Platform, you can make more efficient and informed decisions inside and outside the plant.</span>,
      datacollection: "Data Collection",
      dotdescription: "Interface with field instruments and sensors. Digital IO and Analog inputs. Sends data to our router 4i Dash using wireless mesh technology.",
      dashdescription: "Concentrate data from several 4i Dots, a robust wireless mesh type network. This device includes store and forward capacity and prevents data losses due to network instability. Transmits compressed data packets to the 4i server, either local or cloud based. Ethernet and Wi-Fi versions available.",
      lacdescription: "Device used to host OPC servers and PLC agents of our platform. It supports Siemens, Allen Bradley and Modbus TCP protocols. It has two Ethernet and RS 485 network adapters, as well as Wi-Fi and 4G connectivity.",
      dataaaplications: "IoT Solutions",
      spcdescription: "Statistical process control module with batch and product tracking. Control Graphics.",
      cenergydescription: "Management of energy sources. Online monitoring of consumptions. Alerts to detours or peaks. Configuration of virtual meters.",
      eltdescription: "Management tool for preventive maintenance. Actual measurement of use. Breakdowns reduction.",
      oeedescription: "Calculate and graphically represent the OEE of your equipment and the availability, productivity and quality indicators. Provides data entry screens to manage shift schedules, downtime justification, product line up and quality issues."
      , dotplc : '4i DOT PLC'
    },
    es: {
      contactourexperts: 'CONTACTE A NUESTROS EXPERTOS',
      scheduledemo : 'AGENDE SU DEMO',
      dataprocessing: "PROCESAMIENTO DE DATOS",
      subtitle1: "",
      subtitle: "Nuestra plataforma trabaja bajo el modelo SaaS, procesando los datos en la nube y brindando soluciones específicas para cada tipo de industria.",
      iotbenefits: "",
      iotbenefitstitle: "El avance de la tecnología transformó la manera de procesar la información",
      dataaccessibility: "ACCESIBILIDAD DE DATOS",
      dataaccessinfo: "Nuestra plataforma almacena en la nube la información capturada de las máquinas, permitiendo acceder a los datos 24/7 desde cualquier dispositivo con conexión a Internet. No requiere inversión en infraestructura ni en mantenimiento por parte del cliente.",
      filesecurity: "SEGURIDAD DE LOS ARCHIVOS",
      filesecurityinfo: <span>La seguridad es un aspecto esencial para la información de la compañía.<br /> El almacenamiento en la nube es seguro y garantiza que la información esté disponible y protegida en todo momento.</span>,
      innovation: "INNOVACIÓN",
      innovationinfo: "La digitalización de los datos se ha vuelto necesaria a la hora de tomar decisiones, permitiendo que empresas y fábricas de todos los tamaños puedan beneficiarse de sus ventajas. Con 4i Platform, podrá tomar decisiones más eficientes e informadas dentro y fuera de la planta.",

      datacollection: "Adquisición de Datos",
      dotdescription: "Interfaz con instrumentos y sensores. Entradas analógicas y digitales. Envía datos a nuestro enrutador 4i Dash usando tecnología inalámbrica.",
      dashdescription: "Recopilación de datos de varios 4i DOTS mediante una robusta red inalámbrica. Este dispositivo incluye la recolección, almacenamiento y reenvío de datos. Evita la pérdida de la información debido a la inestabilidad de la red. Transmite paquetes de datos comprimidos al servidor 4i, ya sea local o en la nube.",
      lacdescription: "Dispositivo que se utiliza para alojar servidores OPC y agentes PLC de nuestra plataforma. Soporta protocolos de Siemens, Allen Bradley y Modbus TCP. Posee dos adaptadores de red Ethernet, RS 485, además de conectividad Wi-Fi y 4G.",
      dataaaplications: "Soluciones IoT",
      spcdescription: "Módulo de control estadístico de procesos con seguimiento de lotes y productos. Gráficos de control.",
      cenergydescription: "Gerenciamiento de fuentes energéticas. Seguimiento online de consumos. Alertas ante desvíos o picos. Configuración de medidores virtuales.",
      eltdescription: "Herramienta de gestión para mantenimiento preventivo. Medición real de uso. Reducción de breakdowns.",
      oeedescription: "Calcula y grafica el OEE de sus equipos y los indicadores de disponibilidad, productividad y calidad. Proporciona pantallas de entrada de datos para gestionar los horarios de turnos, la justificación del tiempo de inactividad, la línea de productos y los problemas de calidad."
      , dotplc : '4i DOT PLC'
    },
    pt: {
      contactourexperts: 'ENTRE EM CONTATO COM NOSSOS ESPECIALISTAS',
      scheduledemo : 'AGENDE UMA DEMONSTRAÇÃO',
      dataprocessing: "PROCESSAMENTO DE DADOS",
      subtitle1: "",
      subtitle: "Nossa plataforma funciona sob o modelo SaaS, processando dados na nuvem e fornecendo soluções específicas para cada tipo de setor.",
      iotbenefits: "",
      iotbenefitstitle: "Os avanços na tecnologia transformaram a maneira como as informações são processadas",
      dataaccessibility: "ACESSIBILIDADE DE DADOS",
      dataaccessinfo: "Nossa plataforma armazena as informações capturadas das máquinas na nuvem, permitindo acesso aos dados 24 horas por dia, 7 dias por semana, de qualquer dispositivo com conexão à Internet. Ela não requer nenhum investimento em infraestrutura ou manutenção por parte do cliente.",
      filesecurity: "SEGURANÇA DE ARQUIVOS",
      filesecurityinfo: "A segurança é um aspecto essencial para as informações da empresa. O armazenamento em nuvem é seguro e garante que as informações estejam disponíveis e protegidas o tempo todo.",
      innovation: "INOVAÇÃO",
      innovationinfo: "A digitalização de dados tornou-se uma parte necessária da tomada de decisões, permitindo que empresas e fábricas de todos os tamanhos se beneficiem de suas vantagens. Com 4i Platform, você pode tomar decisões mais eficientes e informadas dentro e fora da fábrica.",

      datacollection: "Coleta de dados",
      dotdescription: "Interface com instrumentos de campo e sensores. Entradas analógicas e digitais. Envia dados para o nosso roteador 4i Dash usando a tecnologia de malha sem fio.",
      dashdescription: "Concentre dados de vários 4i Dots, uma rede robusta do tipo malha sem fio. Esse dispositivo inclui capacidade de armazenamento e encaminhamento e evita perdas de dados devido à instabilidade da rede. Transmite pacotes de dados compactados para o servidor 4i, local ou baseado em nuvem. Versões Ethernet e WI-FI disponíveis.",
      lacdescription: "Dispositivo baseado em Windows usado para hospedar servidores OPC e agentes CLP de 4i Platform. Vários adaptadores de rede para várias camadas de informações. Resolve funções NAT. Protocolos Siemens, Allen-Bradley e ModbusTCP.",
      dataaaplications: "Soluções IoT",
      spcdescription: "Módulo de controle de processo estatístico com rastreamento de lotes e produtos. Gráficos de controle.",
      cenergydescription: "Gerenciamento de fontes de energia. Monitoramento on-line dos consumos. Alertas para desvios ou picos. Configuração de medidores virtuais.",
      eltdescription: "Ferramenta de gerenciamento para manutenção preventiva. Medição real de uso. Redução de quebras.",
      oeedescription: "OEEasy calcula e representa graficamente o OEE de seu equipamento e os indicadores de disponibilidade, produtividade e qualidade. Fornece telas de entrada de dados para gerenciar programações de turnos, justificativa de tempo de inatividade, linha de produtos e problemas de qualidade."
      , dotplc : '4i DOT CLP'
    }
  }

  private altTexts = {
    en: {
      dataaccessibility: 'data access',
      security: 'file security',
      innovation: 'innovative technology',
      dot: 'agile manufacturing',
      dash: 'data acquisition system',
      lac: 'data acquisition device',
      spc: 'spc software',
      cenergy: 'energy efficiency',
      elt: 'predictive maintenance',
      oeeasy: 'oee manufacturing'
    },
    es: {
      dataaccessibility: 'acceso a datos',
      security: 'seguridad de archivos',
      innovation: 'tecnologia innovador',
      dot: 'manufactura agil',
      dash: 'sistema de adquisicion de datos',
      lac: 'dispositivo de adquisicion de datos',
      spc: 'software spc',
      cenergy: 'eficiencia de energia',
      elt: 'mantenimiento predictivo',
      oeeasy: 'fabricacion oee'
    },
    pt: {
      dataaccessibility: 'Acesso de dados',
      security: 'segurança de arquivos',
      innovation: 'tecnologia inovadora',
      dot: 'manufatura ágil',
      dash: 'sistema de aquisição de dados',
      lac: 'dispositivo de aquisição de dados',
      spc: 'software spc',
      cenergy: 'eficiência energética',
      elt: 'mantimento preventivo',
      oeeasy: 'fabricação oee'
    }
  }

  public modal_data = {
    en: {
      server: {
        subtitle: "Data Specs",
        title: "4i STATION",
        specs: [
          {
            title: "ENTERPRISE VERSION",
            info: ['"off the rack" hardware', 'No License limit on Tags and Disk storage', 'Hi Performance + Hi Volume applications', 'Hot Standby option']
          },
          {
            title: "BOX VERSION",
            info: ['Stand alone (allows replication)', '200 Tags included (Expandable to 500)', '10GB real time data limit']
          },
          {
            title: "CLOUD VERSION",
            info: ['Pay as you go.', '4i Tools at no cost', 'BI capacity Free upgrades']
          },
        ],
        img: 'edge-computing-devices-data-specs',
        imgs: 'edge-computing-devices-data-specs-2',
        alt: 'iiot for manufacturers',
        buttontext: 'GET YOUR BROCHURE',
        link: null//'/docs/Flyer_DOT_DASH_SERVER_LAC_EN.pdf'
      }
    },
    es: {
      server: {
        subtitle: "Especificaciones Técnicas",
        title: "DISPOSITIVOS EDGE",
        specs: [
          {
            title: "VERSIÓN ENTERPRISE",
            info: ['"Hardware" listo para usar', 'Sin límite de licencias para etiquetas y almacenamiento en disco', 'Alto rendimiento + aplicaciones de alto volumen', 'Opción de retención en caliente']
          },
          {
            title: "AUTÓNOMO (PERMITE REPLICACIÓN)",
            info: ['Stand alone', '200 etiquetas incluidas (ampliable hasta 500)', 'Límite de datos en tiempo real de 10 GB']
          },
          {
            title: "VERSIÓN EN LA NUBE",
            info: ['Paga sobre la marcha.', 'Herramientas 4i sin personalización.', 'Actualizaciones gratuitas de funciones de BI']
          },
        ],
        img: 'edge-computing-devices-data-specs',
        imgs: 'edge-computing-devices-data-specs-2',
        alt: 'manufactura iiot',
        buttontext: 'DESCARGAR FLYER',
        link: null//'/docs/Flyer_DOT_DASH_SERVER_LAC_EN.pdf'
      }
    },
    pt: {
      server: {
        subtitle: "Especificações de dados",
        title: "4i STATION",
        specs: [
          {
            title: "VERSÃO ENTERPRISE",
            info: ['"Hardware" pronto para uso', 'Sem limite de licença para etiquetas e armazenamento em disco', 'Aplicativos de alto desempenho + alto volume','Opção Hot Standby']
          },
          {
            title: "Autônomo (permite replicação)",
            info: ['Stand alone', '200 tags incluídas (expansível até 500)', 'Limite de 10 GB de dados em tempo real']
          },
          {
            title: "CLOUD VERSION",
            info: ['Pague conforme o uso.', 'Ferramentas 4i sem custo', 'Capacidade de BI Upgrades gratuitos']
          },
        ],
        img: 'edge-computing-devices-data-specs',
        imgs: 'edge-computing-devices-data-specs-2',
        alt: 'fabricação iiot',
        buttontext: 'OBTENHA SEU FOLHETO',
        link: null//'/docs/Flyer_DOT_DASH_SERVER_LAC_EN.pdf'
      }
    }
  }

  displaySpec(product) {
    let modalEl = document.querySelector('product-specs');

    if (modalEl) {
      modalEl.remove();
    }
    const modal: any = document.createElement('product-specs');

    modal.visible = true;
    // modal.data = this.modal_data[product]
    modal.data = this.modal_data[this._procLang][product];
    // modal.content = modalcontent;
    document.body.append(modal);
  }

  openForm() {
    let modalEl = document.querySelector('contact-modal');
    if (modalEl) {
      modalEl.remove();
    }
    const modal: any = document.createElement('contact-modal');
    modal.visible = true;
    modal.language = this._procLang;
    document.body.append(modal);
  }
  render() {
    return (
      <Host>
        <products-banner
          page="dataprocessing"
          main_title={this.dictionary[this._procLang].dataprocessing} text={this.dictionary[this._procLang].subtitle} text1={this.dictionary[this._procLang].subtitle1}
        ></products-banner>

        <trio-display dotted={true} main_title={this.dictionary[this._procLang].iotbenefitstitle} sub_title={this.dictionary[this._procLang].iotbenefits}>
          <hover-card slot="first-card" switch_color={true} card_id="data-accessibility-card">
            <div slot="small-screen-info">
              <div class="small-card-icon">
                <img src="/assets/icons/SVG/data-access-icon.svg" alt={this.altTexts[this._procLang].dataaccessibility} />
              </div>
              <div class="small-card-description">{this.dictionary[this._procLang].dataaccessibility}</div>
            </div>

            <div slot="main-card-info">
              <div class="main-item">
                <img src="/assets/icons/SVG/data-access-icon.svg" alt={this.altTexts[this._procLang].dataaccessibility} />
              </div>
              <div class="main-subtitle">{this.dictionary[this._procLang].dataaccessibility}</div>
            </div>
            <div slot="secondary-card-info">
              <h4>{this.dictionary[this._procLang].dataaccessibility}</h4>
              <p>{this.dictionary[this._procLang].dataaccessinfo}</p>
            </div>
          </hover-card>

          <hover-card slot="second-card" switch_color={true} card_id="file-security-card">
            <div slot="small-screen-info">
              <div class="small-card-icon">
                <img src="/assets/icons/SVG/file-security-icon.svg" alt={this.altTexts[this._procLang].security} />
              </div>
              <div class="small-card-description">{this.dictionary[this._procLang].filesecurity}</div>
            </div>

            <div slot="main-card-info">
              <div class="main-item">
                <img src="/assets/icons/SVG/file-security-icon.svg" alt={this.altTexts[this._procLang].security} />
              </div>
              <div class="main-subtitle">{this.dictionary[this._procLang].filesecurity}</div>
            </div>
            <div slot="secondary-card-info">
              <h4>{this.dictionary[this._procLang].filesecurity}</h4>
              <p>{this.dictionary[this._procLang].filesecurityinfo}</p>
            </div>
          </hover-card>
          <hover-card slot="third-card" switch_color={true} card_id="innovation-card">
            <div slot="small-screen-info">
              <div class="small-card-icon">
                <img src="/assets/icons/SVG/innovative-technology-icon.svg" alt={this.altTexts[this._procLang].innovation} />
              </div>
              <div class="small-card-description">{this.dictionary[this._procLang].innovation}</div>
            </div>

            <div slot="main-card-info">
              <div class="main-item">
                <img src="/assets/icons/SVG/innovative-technology-icon.svg" alt={this.altTexts[this._procLang].innovation} />
              </div>
              <div class="main-subtitle">{this.dictionary[this._procLang].innovation}</div>
            </div>
            <div slot="secondary-card-info" >
              <h4>{this.dictionary[this._procLang].innovation}</h4>
              <p>{this.dictionary[this._procLang].innovationinfo}</p>
            </div>
          </hover-card>
        </trio-display>

        <carousel-component _lang={this._procLang}>
          <div slot="carousel-slot">
            <input type="radio" name="position" class="hide-input" value="1" checked />
            <input type="radio" name="position" class="hide-input" value="2" />
            <input type="radio" name="position" class="hide-input" value="3" />
            <input type="radio" name="position" class="hide-input" value="4" />
            <input type="radio" name="position" class="hide-input" value="5" />
            <input type="radio" name="position" class="hide-input" value="6" />
            <input type="radio" name="position" class="hide-input" value="7" />
            <div id="carousel">
              <div class="item">
                <slide-item imagename='agile-manufacturing-product-data-specs-2' _link={this._route === '/' ? '/data-collection' : `/${this._procLang}/data-collection`} subtitle={this.dictionary[this._procLang].datacollection} _title={this.dictionary[this._procLang].dotplc}
                  description={this.dictionary[this._procLang].dotdescription}
                  altText={this.altTexts[this._procLang].dot}>
                </slide-item>
              </div>
              <div class="item">
                <slide-item imagename='real-time-data-processing-product-data-specs-2' _link={this._route === '/' ? '/data-collection' : `/${this._procLang}/data-collection`} subtitle={this.dictionary[this._procLang].datacollection} _title='4i DASH'
                  description={this.dictionary[this._procLang].dashdescription}
                  altText={this.altTexts[this._procLang].dash}>
                </slide-item>
              </div>
              <div class="item">
                <slide-item imagename='iot-hardware-product-data-specs-2'_link={this._route === '/' ? '/data-collection' : `/${this._procLang}/data-collection`} subtitle={this.dictionary[this._procLang].datacollection} _title='4i MicroLAC'
                  description={this.dictionary[this._procLang].lacdescription}
                  altText={this.altTexts[this._procLang].lac}>
                </slide-item>
              </div>
              <div class="item B">
                <slide-item imagename='spc-software-app-carousel' _link={this._route === '/' ? '/data-applications' : `/${this._procLang}/data-applications`}   subtitle={this.dictionary[this._procLang].dataaaplications} _title='SPC' description={this.dictionary[this._procLang].spcdescription}
                  altText={this.altTexts[this._procLang].spc}>

                </slide-item>
              </div>
              <div class="item C">
                <slide-item imagename='energy-efficiency-measurement-app-carousel' _link={this._route === '/' ? '/data-applications' : `/${this._procLang}/data-applications`}  subtitle={this.dictionary[this._procLang].dataaaplications} _title='CENERGY' description={this.dictionary[this._procLang].cenergydescription}
                  altText={this.altTexts[this._procLang].cenergy}>

                </slide-item>
              </div>
              <div class="item D">
                <slide-item imagename='predictive-maintenance-app-carousel' _link={this._route === '/' ? '/data-applications' : `/${this._procLang}/data-applications`}  subtitle={this.dictionary[this._procLang].dataaaplications} _title='ELT' description={this.dictionary[this._procLang].eltdescription}
                  altText={this.altTexts[this._procLang].elt}>

                </slide-item>
              </div>
              <div class="itemC item E">
                <slide-item imagename='oee-manufacturing-app-carousel' _link={this._route === '/' ? '/data-applications' : `/${this._procLang}/data-applications`}  subtitle={this.dictionary[this._procLang].dataaaplications} _title='OEEASY' description={this.dictionary[this._procLang].oeedescription}
                  altText={this.altTexts[this._procLang].oeeasy}>

                </slide-item>
              </div>

            </div>
          </div>
        </carousel-component>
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

        <section class="info" style={{margin: '3.5rem 0' }}>
        <h4 style={{textAlign: 'center'}}>{this.dictionary[this._procLang].contactourexperts}</h4>
        {
          this._procLang == 'en' ?
            <div class="demo-button" onClick={() => this.openForm()}>{this.dictionary[this._procLang].scheduledemo}</div>
            :
            <div class="demo-button">
              <a target='_blank' href='https://meetings.hubspot.com/julian-emanuel/julian-emanueldemo-4i-oeeasy?uuid=d590351f-43a8-440b-8f3f-60268f318d9d'>
                <div class="">{this.dictionary[this._procLang].scheduledemo}</div>
              </a>
            </div>
        }
        </section>
        <footer-component _lang={this._procLang}>
        </footer-component>
      </Host>
    );
  }

}
