import { Component, h, Host, Prop } from '@stencil/core';

@Component({
  tag: 'data-collection',
  styleUrl: 'data-collection.css',
})
export class DataCollection {

  @Prop() _lang: string = "en" || "es" || "pt";
  @Prop() _route:string;

  private modal_data = {
    en: {
      dot: {
        subtitle: "Data Specs",
        title: "4i DOT PLC",
        specs: [{
          title: "", info: ["8X 24VDC digital inputs (all hsc capable).",
            "4X 0-10v/4-20ma opto-isolated analog inputs.",
            "4X Solid state digital output.",
            "100 ms sampling rate.",
            "2.4 ghz mesh network.",
            "Remote configuration.",
            "Programmable PLC.",
            "9v-34vac/dc power supply.",
            "Backup battery included."
          ]
        }],
        img: 'agile-manufacturing-product-data-specs',
        imgs: 'agile-manufacturing-product-data-specs-2',
        alt:'agile manufacturing',
        buttontext: "Products Flyer",
        link: '/docs/Flyer_DOT_DASH_MicroLAC_EN.pdf'
      },
      dash: {
        subtitle: "Data Specs",
        title: "4i DASH",
        specs: [{ title: "", info: ['Wi-Fi and Ethernet versions.', '1GB Store & Forward capacity.', 'Supports up to 5 DOTs at maximum frequency.', '100-240 VAC power supply.', 'IP Enclosure.', 'Remote firmware configuration and upgrade.'] }],
        img: 'real-time-data-processing-product-data-specs',
        imgs: 'real-time-data-processing-product-data-specs-2',
        alt: 'data acquisition system',
        buttontext: 'Products Flyer',
        link: '/docs/Flyer_DOT_DASH_MicroLAC_EN.pdf'
      },
      lac: {
        subtitle: "Data Specs",
        title: "4i MicroLAC",
        specs: [{
          title: "", 
          info: [
            "Immediate connection to the 4i cloud.",
            "Industrial solid state computer.",
            "Storage and forwarding capacity.",
            "Ability to use Siemens protocols (S7 300/400/1200/1500).",
            "Allen-Bradley Micrologix / ControlLogix, Modbus TPC / RTU RS485 and OPC UA.",
            "Wi-Fi, 4G, RS485 and Ethernet adapters x2.",
            "Centralized quick configuration via active standby option.",
            "Safe shutdown (typically 16 sec)."
          ]
        }],
        img: 'iot-hardware-product-data-specs',
        imgs: 'iot-hardware-product-data-specs-2',
        alt: 'data acquisition device',
        buttontext: 'Products Flyer',
        link: '/docs/Flyer_DOT_DASH_MicroLAC_EN.pdf'
      }
    },
    es: {
      dot: {
        subtitle: "Especificaciones Técnicas",
        title: "4i DOT PLC",
        specs: [{
          title: "", info: ["8X 24VCC Entradas digitales (todas con capacidad hsc).",
            "4X Entradas analógicas opto-aisladas 0-10v/4-20ma.",
            "4X Salida digital estado sólido.",
            "Frecuencia de muestreo 100 ms.",
            "Red mesh 2.4 ghz.",
            "Configuración remota.",
            "PLC programable.",
            "Alimentación 9v-34vac/dc.",
            "Respaldo con batería incluida."]
        }],
        img: 'agile-manufacturing-product-data-specs',
        imgs: 'agile-manufacturing-product-data-specs-2',
        alt: 'manufactura agil',
        buttontext: "Descargar flyer",
        link: '/es/docs/Flyer_DOT_DASH_MicroLAC_ES.pdf'
      },
      dash: {
        subtitle: "Especificaciones Técnicas",
        title: "4i DASH",
        specs: [{
          title: "",
          info: ["Versiones Wi-Fi y Ethernet.",
            "Capacidad Store & Forward, buffer de 1GB.",
            "Soporta hasta 5 Dots a frecuencia máxima.",
            "Configuración y actualización de firmware remota.",
            "Alimentación 100 – 240VAC.",
            "Gabinete IP."]
        }],
        img: 'real-time-data-processing-product-data-specs',
        imgs: 'real-time-data-processing-product-data-specs-2',
        alt: 'sistema de adquisicion de datos',
        buttontext: 'Descargar flyer',
        link: '/es/docs/Flyer_DOT_DASH_MicroLAC_ES.pdf'
      },
      lac: {
        subtitle: "Especificaciones Técnicas",
        title: "4i MicroLAC",
        specs: [{
          title: "", 
          info: [
            "Conexión inmediata con la nube de 4i.",
            "Computadora industrial de estado sólido.",
            "Capacidad de almacenamiento y reenvío.",
            "Posibilidad de usar protocolos de Siemens (S7 300/400/1200/1500), Allen-Bradley Micrologix / ControlLogix, Modbus TPC / RTU RS485 y OPC UA.",
            "Wi-Fi, 4G, RS485 y adaptadores Ethernet x2.",
            "Configuración rápida centralizada mediante la opción de espera activa.",
            "Apagado seguro (típicamente 16 seg).",
          ]
        }],
        img: 'iot-hardware-product-data-specs',
        imgs: 'iot-hardware-product-data-specs-2',
        alt: 'dispositivo de adquisicion de datos',
        buttontext: 'Descargar flyer',
        link: '/es/docs/Flyer_DOT_DASH_MicroLAC_ES.pdf'
      }
    },
    pt: {
      dot: {
        subtitle: "Especificações de dados",
        title: "4i DOT CLP",
        specs: [{
          title: "", info: ["8X entradas digitais de 24 VCC (todas compatíveis com HSC).",
            "4X entradas analógicas opto-isoladas 0-10v/4-20ma.",
            "4X saídas digitais de estado sólido.",
            "Taxa de amostragem de 100 ms.",
            "Rede em malha de 2,4 Ghz.",
            "Configuração remota.",
            "CLP programável.",
            "Fonte de alimentação 9v-34vac/dc.",
            "Bateria de reserva incluída."]
        }],
        img: 'agile-manufacturing-product-data-specs',
        imgs: 'agile-manufacturing-product-data-specs-2',
        alt: 'manufatura ágil',
        buttontext: "Folheto de produtos",
        link: '/pt/docs/Flyer_DOT_DASH_MicroLAC_PT.pdf'
      },
      dash: {
        subtitle: "Especificações de dados",
        title: "4i DASH",
        specs: [{
          title: "",
          info: ["Versões Wi-Fi e Ethernet.",
            "Capacidade de armazenamento e encaminhamento de 1 GB.",
            "Suporta até 5 DOTs na frequência máxima.",
            "Configuração e atualização remota do firmware.",
            "Fonte de alimentação de 100-240 VCA.",
            "Gabinete IP."]
        }],
        img: 'real-time-data-processing-product-data-specs',
        imgs: 'real-time-data-processing-product-data-specs-2',
        alt: 'sistema de aquisição de dados',
        buttontext: 'Folheto de produtos',
        link: '/pt/docs/Flyer_DOT_DASH_MicroLAC_PT.pdf'
      },
      lac: {
        subtitle: "Especificações de dados",
        title: "4i MicroLAC",
        specs: [{
          title: "", info: [
            "Conexão imediata com a nuvem 4i.",
            "Computador industrial de estado sólido.",
            "Capacidade de armazenamento e encaminhamento.",
            "Capacidade de usar os protocolos Siemens (S7 300/400/1200/1500), Allen-Bradley Micrologix / ControlLogix, Modbus TPC / RTU RS485 e OPC UA.",
            "Adaptadores Wi-Fi, 4G, RS485 e Ethernet x2.",
            "Configuração centralizada rápida por meio da opção de espera ativa.",
            "Desligamento seguro (normalmente 16 segundos)."
          ]
        }],
        img: 'iot-hardware-product-data-specs',
        imgs: 'iot-hardware-product-data-specs-2',
        alt: 'dispositivo de aquisição de dados',
        buttontext: 'Folheto de produtos',
        link: '/pt/docs/Flyer_DOT_DASH_MicroLAC_PT.pdf'
      }
    }
  }

  private dictionary = {
    en: {
      dotplc : '4i DOT PLC',
      contactourexperts: 'CONTACT OUR EXPERTS',
      scheduledemo : 'SCHEDULE A DEMO',
      datacollection: "DATA COLLECTION",
      subtitle1: "Did you know that you can capture information from your plant in real time?",
      subtitle: "Our platform facilitates data acquisition, allowing direct processing of information from your machines in real time.",
      dottitle: "WIRELESS IOT REMOTE UNIT",
      dotdescription: "Interface with field instruments and sensors. Digital IO and Analog inputs. Sends data to our router 4i Dash using wireless mesh technology.",
      dashtitle: "WIRELESS IIOT GATEWAY",
      dashdescription: "Data collection from multiple 4i Dots via a robust wireless network. This device includes data collection, storage and forwarding. Prevents data loss through Store & Forward functionality. Transmits compressed data packets to the cloud. Ethernet and Wi-Fi versions available.",
      lactitle: "LOCAL AREA COMPUTER",
      lacdescription: "Device used to host OPC servers and PLC agents of our platform. It supports Siemens, Allen Bradley and Modbus TCP protocols. It has two Ethernet and RS 485 network adapters, as well as Wi-Fi and 4G connectivity.",
      dataspecs: "DATA SPECS",
      iotbenefits: "Benefits of IoT Products",
      iotbenefitstitle: "3 benefits of using our hardware for data acquisition.",
      card1title: {
        1: "COST",
        2: "REDUCTION",
        3: "COST REDUCTION"
      },
      moderntech: "Access state-of-the-art technology to collect reliable and quality data. Optimize resource consumption, ensuring low operating costs and sustainable practices.",
      quicksetup: "QUICK SETUP AND EASY INSTALLATION",
      digitaltransform: "Through a simple installation and configuration you will be able to have constant communication in all your devices.",
      openconnectivity: "SECURE DATA",
      fullconn: "Our equipment works with encrypted data and Store & Forward capability, making it easy not to lose data in case of unstable internet signals.",

      dataprocessing: "Data Processing",
      fiserver: "EDGE DEVICE",
      serverdescription: "Serve as data concentrators, acquiring information from 4i DASH and 4i PLC Agents. Flexible topology allow data processing where you need it. From Edge to Cloud we have the right solution for your needs.",
      dataapplications: "IoT Solutions",
      cenergydescription: "Management of energy sources. Online monitoring of consumptions. Alerts to detours or peaks. Configuration of virtual meters.",
      eltdescription: "Management tool for preventive maintenance. Actual measurement of use. Breakdowns reduction.",
      oeedescription: "Calculate and graphically represent the OEE of your equipment and the availability, productivity and quality indicators. Provides data entry screens to manage shift schedules, downtime justification, product line up and quality issues.",
      spcdescription: "Statistical process control module with batch and product tracking. Control Graphics."
    },
    es: {
      dotplc : '4i DOT PLC',
      contactourexperts: 'CONTACTE A NUESTROS EXPERTOS',
      scheduledemo : 'AGENDE SU DEMO',
      datacollection: "ADQUISICIÓN DE DATOS",
      subtitle1: "¿Sabía que puede capturar la información de su planta en tiempo real?",
      subtitle: "Nuestra plataforma facilita la adquisición de datos, permitiendo el procesamiento directo de información desde sus máquinas en tiempo real.",
      dottitle: "UNIDAD DE ADQUISICIÓN INALÁMBRICA",
      dotdescription: "Interfaz con instrumentos y sensores. Entradas analógicas y digitales. Envía datos a nuestro enrutador 4i Dash usando tecnología inalámbrica.",
      dashtitle: "WIRELESS IIOT GATEWAY",
      dashdescription: "Recopilación de datos de varios 4i Dots mediante una robusta red inalámbrica. Este dispositivo incluye la recolección, almacenamiento y reenvío de datos. Evita la pérdida de la información mediante la funcionalidad de Store & Forward. Transmite paquetes de datos comprimidos a la nube. Versiones Ethernet y Wi-Fi disponibles.",
      lactitle: "AGENTE DE ADQUISICIÓN LOCAL",
      lacdescription: "Dispositivo que se utiliza para alojar servidores OPC y agentes PLC de nuestra plataforma. Soporta protocolos de Siemens, Allen Bradley y Modbus TCP. Posee dos adaptadores de red Ethernet, RS 485, además de conectividad Wi-Fi y 4G.",
      dataspecs: "DESCRIPCIÓN TÉCNICA",
      iotbenefits: "Nuestros productos IoT",
      iotbenefitstitle: "3 beneficios de utilizar nuestro hardware para la adquisición de datos",
      card1title: {
        1: "REDUCCIÓN",
        2: "DE COSTOS",
        3: "REDUCCIÓN DE COSTOS"
      },
      moderntech: "Acceda a tecnología de vanguardia para recolectar datos confiables y de calidad. Optimice el consumo de recursos, garantizando bajos costos operativos y prácticas sustentables.",
      quicksetup: "CONFIGURACIÓN RÁPIDA Y DE FÁCIL INSTALACIÓN",
      digitaltransform: "Por medio de una instalación y configuración sencillas podrá tener una comunicación constante en todos sus dispositivos.",
      openconnectivity: "DATOS SEGUROS",
      fullconn: "Nuestros equipos trabajan con datos encriptados y  la capacidad de Store & Forward, evitando que estos se pierdan ante señales de internet inestables.",
      dataprocessing: "Procesamiento de Datos",
      fiserver: "DISPOSITIVOS EDGE",
      serverdescription: "Servidor para la recolección de datos y adquisición de la información desde 4i DASH y agentes 4i para PLCs. La topología flexible permite el procesamiento de datos donde lo necesite, tenemos las soluciones adecuadas para sus necesidades.",
      dataapplications: "Soluciones IoT",
      cenergydescription: "Gerenciamiento de fuentes energéticas. Seguimiento online de consumos. Alertas ante desvíos o picos. Configuración de medidores virtuales.",
      eltdescription: "Herramienta de gestión para mantenimiento preventivo. Medición real de uso. Reducción de breakdowns.",
      oeedescription: "Calcula y grafica el OEE de sus equipos y los indicadores de disponibilidad, productividad y calidad. Proporciona pantallas de entrada de datos para gestionar los horarios de turnos, la justificación del tiempo de inactividad, la línea de productos y los problemas de calidad.",
      spcdescription: "Módulo de control estadístico de procesos con seguimiento de lotes y productos. Gráficos de control."

    },
    pt: {
      dotplc : '4i DOT CLP',
      contactourexperts: 'ENTRE EM CONTATO COM NOSSOS ESPECIALISTAS',
      scheduledemo : 'AGENDE UMA DEMONSTRAÇÃO',
      datacollection: "AQUISIÇÃO DE DADOS",
      subtitle1: "Você sabia que pode capturar informações de sua fábrica em tempo real?",
      subtitle: "Nossa plataforma facilita a aquisição de dados, permitindo o processamento direto das informações de suas máquinas em tempo real.",
      dottitle: "UNIDADE DE AQUISIÇÃO WIRELESS",
      dotdescription: "Interface com instrumentos e sensores de campo. Entradas analógicas e digitais. Envia dados para o nosso roteador 4i Dash usando a tecnologia de malha sem fio.",
      dashtitle: "GATEWAY IIOT SEM FIO",
      dashdescription: "Coleta de dados de vários 4i Dots por meio de uma rede sem fio robusta. Esse dispositivo inclui coleta, armazenamento e encaminhamento de dados. Evita a perda de dados por meio da funcionalidade Store & Forward. Transmite pacotes de dados compactados para a nuvem. Versões Ethernet e Wi-Fi disponíveis.",
      lactitle: "COMPUTADOR DE ÁREA LOCAL",
      lacdescription: "Dispositivo usado para hospedar servidores OPC e agentes CLP de nossa plataforma. Ele é compatível com os protocolos Siemens, Allen Bradley e Modbus TCP. Possui dois adaptadores de rede Ethernet e RS 485, bem como conectividade Wi-Fi e 4G.",
      dataspecs: "ESPECIFICAÇÕES DE DADOS",
      iotbenefits: "Benefícios dos produtos de IoT",
      iotbenefitstitle: "3 benefícios de usar nosso hardware para aquisição de dados.",
      card1title: {
        1: "REDUÇÃO",
        2: "DE CUSTOS",
        3: "REDUÇÃO DE CUSTOS"
      },
      moderntech: "Acesse tecnologia de ponta para coletar dados confiáveis e de qualidade. Otimizar o consumo de recursos, garantindo baixos custos operacionais e práticas sustentáveis.",
      quicksetup: "CONFIGURAÇÃO RÁPIDA E FÁCIL INSTALAÇÃO",
      digitaltransform: "Por meio de instalação e configuração simples, você pode ter comunicação constante em todos os seus dispositivos.",
      openconnectivity: "DADOS SEGUROS",
      fullconn: "Nossos equipamentos trabalham com dados criptografados e com o recurso Store & Forward, garantindo que os dados não sejam perdidos em caso de sinais de Internet instáveis.",
      dataprocessing: "Processamento de dados",
      fiserver: "DISPOSITIVO DE BORDA",
      serverdescription: "Funcionam como concentradores de dados, adquirindo informações dos agentes 4i DASH e 4i CLP. A topologia flexível permite o processamento de dados onde você precisar. Da borda à nuvem, temos a solução certa para suas necessidades.",
      dataapplications: "Soluções IoT",
      cenergydescription: "Gerenciamento de fontes de energia. Monitoramento on-line do consumo. Alertas de desvios ou picos. Configuração de medidores virtuais.",
      eltdescription: "Ferramenta de gerenciamento para manutenção preventiva. Medição real de uso. Redução de avarias.",
      oeedescription: "Ele calcula e representa graficamente o OEE de seu equipamento e os indicadores de disponibilidade, produtividade e qualidade. Fornece telas de entrada de dados para gerenciar programações de turnos, justificativa de tempo de inatividade, linha de produtos e problemas de qualidade.",
      spcdescription: "Módulo de controle estatístico de processos com rastreamento de lotes e produtos. Gráficos de controle."

    }
  }

  private altTexts = {
    en: {
      dot: 'agile manufacturing',
      dash: 'real time data processing',
      lac: 'iot hardware',
      server: 'iiot for manufacturers',
      spc: 'spc software',
      cenergy: 'energy efficiency',
      elt: 'preventive maintenance',
      oeeasy: 'oee manufacturing',
      costreduction: 'reduce costs',
      quicksetup: 'installation made easy',
      openconnectivity:'multiple connections'
    },
    es: {
      dot: 'manufactura agil',
      dash: 'procesamiento de datos',
      lac: 'hardware iot',
      server: 'manufactura iiot',
      spc: 'software spc',
      cenergy: 'eficiencia de energia',
      elt: 'mantenimiento preventivo',
      oeeasy: 'fabricacion oee',
      costreduction: 'reducir costos',
      quicksetup: 'instalacion facil ',
      openconnectivity:'multiple conectividad'
    },
    pt: {
      dot: 'fabricação ágil' ,
      dash: 'processamento de dados',
      lac: 'hardware iot',
      server: 'iiot fabricação',
      spc: 'software spc',
      cenergy: 'eficiência energética',
      elt: 'manutenção preventiva',
      oeeasy: 'fabricação oee',
      costreduction: 'reduzir custos',
      quicksetup: 'instalação fácil',
      Openconnectivity: 'conectividade múltipla'
    }
  }

  displaySpec(product) {
    let modalEl = document.querySelector('product-specs');

    if (modalEl) {
      modalEl.remove();
    }
    const modal: any = document.createElement('product-specs');

    // console.log("about to open modal");
    modal.visible = true;
    modal.data = this.modal_data[this._lang][product];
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
     modal.language = this._lang;
    document.body.append(modal);
  }
  render() {
    return (<Host>
      <products-banner
        page="datacollection"
        main_title={this.dictionary[this._lang].datacollection} text={this.dictionary[this._lang].subtitle} text1={this.dictionary[this._lang].subtitle1}
      ></products-banner>
      <product-display background="gray_bg" switch_order={false}>
        <div slot="item-start" class="grid">
          <img class="product" src="/assets/agile-manufacturing-product.png" alt={this.altTexts[this._lang].dot} />
        </div>
        <div slot="item-end">
          <h5>{this.dictionary[this._lang].dotplc}</h5>
          <h4>{this.dictionary[this._lang].dottitle}</h4>
          <p>{this.dictionary[this._lang].dotdescription}</p>
        </div>
        <div slot="buttons">
          <a onClick={() => this.displaySpec('dot')} class="button orange">
            <div>{this.dictionary[this._lang].dataspecs}</div>
          </a>
        </div>
      </product-display>


      <product-display background="white_bg" switch_order={true}>
        <div slot="item-end" class="grid">
          <img class="product" src="/assets/real-time-data-processing-product.png" alt={this.altTexts[this._lang].dash} />
        </div>
        <div slot="item-start">
          <h5>4i DASH</h5>
          <h4>{this.dictionary[this._lang].dashtitle}</h4>
          <p>{this.dictionary[this._lang].dashdescription}</p>
        </div>
        <div slot="buttons">
          <a onClick={() => this.displaySpec('dash')} class="button orange">
            <div>{this.dictionary[this._lang].dataspecs}</div>
          </a>
        </div>
      </product-display>

      <product-display background="gray_bg">
        <div slot="item-start" class="grid">
          <img class="product" src="/assets/iot-hardware-product.png" alt={this.altTexts[this._lang].lac} />
        </div>
        <div slot="item-end">
          <h5>4i MicroLAC</h5>
          <h4>{this.dictionary[this._lang].lactitle}</h4>
          <p>{this.dictionary[this._lang].lacdescription}</p>

        </div>
        <div slot="buttons">
          <a onClick={() => this.displaySpec('lac')} class="button orange">
            <div>{this.dictionary[this._lang].dataspecs}</div>
          </a>
        </div>
      </product-display>

      <trio-display dotted={true} main_title={this.dictionary[this._lang].iotbenefitstitle} sub_title={this.dictionary[this._lang].iotbenefits}>
        <hover-card slot="first-card" switch_color={true} card_id="cost-reduction-card">

          <div slot="small-screen-info">
            <div class="small-card-icon">
              <img src="/assets/icons/SVG/reduce-costs-icon.svg" alt={this.altTexts[this._lang].costreduction} />
            </div>
            <div class="small-card-description">{this.dictionary[this._lang].card1title[1]} <br /> {this.dictionary[this._lang].card1title[2]}</div>
          </div>

          <div slot="main-card-info">
            <div class="main-item">
              <img src="/assets/icons/SVG/reduce-costs-icon.svg" alt={this.altTexts[this._lang].costreduction} />
            </div>
            <div class="main-subtitle">{this.dictionary[this._lang].card1title[1]} <br /> {this.dictionary[this._lang].card1title[2]}</div>
          </div>
          <div slot="secondary-card-info">
            <h4>{this.dictionary[this._lang].card1title[3]}</h4>
            <p>{this.dictionary[this._lang].moderntech}</p>
          </div>
        </hover-card>
        <hover-card slot="second-card" switch_color={true} card_id="quick-setup-card">

          <div slot="small-screen-info">
            <div class="small-card-icon">
              <img src="/assets/icons/SVG/installation-made-easy-icon.svg" alt={this.altTexts[this._lang].quicksetup} />
            </div>
            <div class="small-card-description">{this.dictionary[this._lang].quicksetup}</div>
          </div>

          <div slot="main-card-info">
            <div class="main-item">
              <img src="/assets/icons/SVG/installation-made-easy-icon.svg" alt={this.altTexts[this._lang].quicksetup} />
            </div>
            <div class="main-subtitle">{this.dictionary[this._lang].quicksetup}</div>
          </div>
          <div slot="secondary-card-info">
            <h4 class="uppercase-text">{this.dictionary[this._lang].quicksetup}</h4>
            <p>{this.dictionary[this._lang].digitaltransform}</p>
          </div>
        </hover-card>
        <hover-card slot="third-card" switch_color={true} card_id="open-connectivity-card">
          <div slot="small-screen-info">
            <div class="small-card-icon">
              <img src="/assets/icons/SVG/multiple-connections-icon.svg" alt={this.altTexts[this._lang].openconnectivity} />
            </div>
            <div class="small-card-description">{this.dictionary[this._lang].openconnectivity}</div>
          </div>

          <div slot="main-card-info">
            <div class="main-item">
              <img src="/assets/icons/SVG/multiple-connections-icon.svg" alt={this.altTexts[this._lang].openconnectivity} />
            </div>
            <div class="main-subtitle">{this.dictionary[this._lang].openconnectivity}</div>
          </div>
          <div slot="secondary-card-info" >
            <h4>{this.dictionary[this._lang].openconnectivity}</h4>
            <p>{this.dictionary[this._lang].fullconn}</p>
          </div>
        </hover-card>
      </trio-display>

      <carousel-component _lang={this._lang}>
        <div slot="carousel-slot">
          <input type="radio" name="position" class="hide-input" value="1" checked />
          <input type="radio" name="position" class="hide-input" value="2" />
          <input type="radio" name="position" class="hide-input" value="3" />
          <input type="radio" name="position" class="hide-input" value="4" />
          {/* <input type="radio" name="position" class="hide-input" value="5" /> */}
          <div id="carousel">
            {/* <div class="item">
              <slide-item imagename='edge-computing-devices-data-specs-2' _link={this._route === '/' ? '/data-processing' : `/${this._lang}/data-processing`} subtitle={this.dictionary[this._lang].dataprocessing} _title={this.dictionary[this._lang].fiserver}
                description={this.dictionary[this._lang].serverdescription} altText={this.altTexts[this._lang].server}>
              </slide-item>

            </div> */}
            <div class="itemC item B">
              <slide-item imagename='spc-software-app-carousel' _link={this._route === '/' ? '/data-applications' : `/${this._lang}/data-applications`}
                subtitle={this.dictionary[this._lang].dataapplications} _title='SPC'
                description={this.dictionary[this._lang].spcdescription} altText={this.altTexts[this._lang].spc}>

              </slide-item>
            </div>
            <div class="itemC item C">
              <slide-item imagename='energy-efficiency-measurement-app-carousel' _link={this._route === '/' ? '/data-applications' : `/${this._lang}/data-applications`} subtitle={this.dictionary[this._lang].dataapplications} _title='CENERGY' description={this.dictionary[this._lang].cenergydescription}
               altText={this.altTexts[this._lang].cenergy}>

              </slide-item>
            </div>
            <div class="itemC item D">
              <slide-item imagename='predictive-maintenance-app-carousel' _link={this._route === '/' ? '/data-applications' : `/${this._lang}/data-applications`} subtitle={this.dictionary[this._lang].dataapplications} _title='ELT' description={this.dictionary[this._lang].eltdescription}
               altText={this.altTexts[this._lang].elt}>

              </slide-item>
            </div>
            <div class="itemC item E">
              <slide-item imagename='oee-manufacturing-app-carousel'_link={this._route === '/' ? '/data-applications' : `/${this._lang}/data-applications`} subtitle={this.dictionary[this._lang].dataapplications} _title='OEEASY' description={this.dictionary[this._lang].oeedescription}
               altText={this.altTexts[this._lang].oeeasy}>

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
        <h4 style={{textAlign: 'center'}}>{this.dictionary[this._lang].contactourexperts}</h4>
        {
          this._lang == 'en' ?
            <div class="demo-button" onClick={() => this.openForm()}>{this.dictionary[this._lang].scheduledemo}</div>
            :
            <div class="demo-button">
              <a target='_blank' href='https://meetings.hubspot.com/julian-emanuel/julian-emanueldemo-4i-oeeasy?uuid=d590351f-43a8-440b-8f3f-60268f318d9d'>
                <div class="">{this.dictionary[this._lang].scheduledemo}</div>
              </a>
            </div>
        }
        </section>
      <footer-component _lang={this._lang}>
      </footer-component>
    </Host>
    );
  }

}
