import { Component, Host, h, Element, Prop } from '@stencil/core';

@Component({
  tag: 'data-applications',
  styleUrl: 'data-applications.css',
  // shadow: true,
})
export class DataApplications {
  @Prop() applicLang: string = "en" || "es" || "pt";
  @Prop() _route: string;
  @Element() element: HTMLElement;

  private dictionary = {
    en: {
      dotplc: '4i DOT PLC',
      dataapplications: "DATA ANALYSIS",
      dataapptitle: "Data digitalization is essential to maximize profits, detect improvement opportunities and make more efficient decisions. With data captured directly from your machines, and through our solutions, you can know the status of your processes in real time, inside and outside the plant.",
      oeeasydescr: "Automatically calculates the OEE (Overall equipment effectiveness) of your equipment and the availability, productivity and quality indicators. It facilitates the control of productive stops and their analysis. You will be able to make more efficient decisions thanks to historical records.",
      learnmore: "Learn more",
      gotowebsite: "Go to website",
      eltdescr: "Management tool for preventive maintenance, with real usage measurement and breakdown reduction.",
      cenergydescr: "Allows you to supervise your energy sources with online monitoring of consumption, alerts in case of deviations or peaks and configuration of virtual meters.",
      spcdescr: "Statistical process control module with batch and product tracking.",
      fiapps: "4i Applications",
      oeeasysubtitle: "Increase your production in less time",
      oeeasy: {
        1: <span><b>OEEasy</b> calculates and graphs the OEE of your equipment to analyze the efficiency of your machines and production lines in real time.</span>,
        2: <span><b>OEEasy</b> acquires production data in one of two ways: directly from the machines or from the installed infrastructure.</span>,
        3: <span><b>OEEasy</b> monitors the status of production lines in real time to facilitate decision making.</span>
      },
      eltsubtitle: "Equipment Life Tracking",
      elt: {
        1: "See the big picture and take preventive measures to avoid losses.",
        2: <span>The <b>ELT</b> solution automatically tracks how your equipment is functioning and has the flexibility to organize the data either chronologically, by total time or by work cycle.</span>,
        3: <span><b>ELT</b> improve maintenance management thanks to the use of configurable maintenance campaigns and accounting reports.</span>
      },
      spcsubtitle: "Statistical Process Control Module",
      spc: {
        1: <span>Use <b>SPC</b> to track both lots and products.</span>,
        2: <span>The <b>SPC</b> solution gives you all the flexibility you need to track your operations. For each product, product line or barch:</span>,
        3: "Select the key variables to track.",
        4: "Set the high and low parameters.",
        5: "Connect directly to PLCs, weight scale or other instruments to automatically record key measurements."
      },
      cenergysubtitle: "See your energy",
      cenergy: {
        1: "KPI for energy efficiency.",
        2: " Start working your way downstreaming and control your assets with this fully scalable resource management application.",
        3: "Water, gas or any other energy source can be integrated through simple flow pulse integration."
      },
      getbrochure: "Get your brochure",
      datacollection: "Data Collection",
      dotdescription: "Interface with field instruments and sensors. Digital IO and Analog inputs. Sends data to our router 4i Dash using wireless mesh technology.",
      dashdescription: "Concentrate data from several 4i Dots, a robust wireless mesh type network. This device includes store and forward capacity and prevents data losses due to network instability. Transmits compressed data packets to the 4i server, either local or cloud based. Ethernet and Wi-Fi versions available.",
      lacdescription: "Device used to host OPC servers and PLC agents of our platform. It supports Siemens, Allen Bradley and Modbus TCP protocols. It has two Ethernet and RS 485 network adapters, as well as Wi-Fi and 4G connectivity.",

      iotbenefits: "Benefits of IoT Products",
      goodqualitydata: "Real data, efficient decisions",
      customreports: "CUSTOM REPORTS",
      customreportstext: "By creating reports, customized trend views, alarms and graphs you can visualize your information from anywhere.",
      informationava: "24/7 INFORMATION AVAILABILITY",
      informationavatext: "Visualize your data from day zero by installing our IoT hardware or PLC connection agents. Control your plant operations from your smartphone, tablet or computer.",
      smartdecision: "SMART DECISION MAKING",
      smartdecisiontext: "With the information obtained, you will be able to make decisions that will allow you to reduce costs and increase your competitiveness.",

      contactourexperts: 'CONTACT OUR EXPERTS',
      scheduledemo: 'SCHEDULE A DEMO'
      , moreinfo: "More Information"
    },
    es: {
      dotplc: '4i DOT PLC',
      dataapplications: "ANÁLISIS DE DATOS",
      dataapptitle: "La digitalización de los datos es fundamental para maximizar las ganancias, detectar oportunidades de mejora y tomar decisiones más eficientes. Con los datos capturados directamente de sus máquinas, y a través de nuestras soluciones, podrá conocer el estado de sus procesos en tiempo real, dentro y fuera de la planta.",
      oeeasydescr: "Calcula automáticamente el OEE (Overall equipment effectiveness) de sus equipos y los indicadores de disponibilidad, productividad y calidad. Facilita el control de paradas productivas y el análisis de las mismas. Podrá tomar decisiones más eficientes al contar con registros históricos.",
      learnmore: "+Info",
      gotowebsite: "Visita OEEasy",
      eltdescr: "Herramienta de gestión para mantenimiento preventivo, con medición real de uso y reducción de breakdowns.",
      cenergydescr: "Permite supervisar sus fuentes energéticas con seguimiento en línea de consumos, alertas ante desvíos o picos y configuración de medidores virtuales.",
      spcdescr: "Módulo de control estadístico de procesos con seguimiento de lotes y productos.",
      fiapps: "Soluciones IoT",
      oeeasysubtitle: "Increase your production in less time",

      oeeasy: {
        1: <span><b>OEEasy</b> calcula y grafica el OEE de sus equipos para el análisis de la eficiencia de sus máquinas y líneas de producción en tiempo real.</span>,
        2: <span><b>OEEasy</b> adquiere los datos de su producción a través de 2 modalidades: directamente de sus máquinas o desde la infraestructura instalada.</span>,
        3: <span><b>OEEasy</b> permite conocer cómo se está aprovechando la capacidad instalada para una correcta toma de decisiones a nivel gerencial.</span>
      },
      eltsubtitle: "Equipment Life Tracking",
      elt: {
        1: "Vea el panorama completo para tomar medidas preventivas y evitar pérdidas.",
        2: <span>La solución <b>ELT</b> adquiere datos automáticamente de sus equipos para realizar el seguimiento real de sus activos.</span>,
        3: "Reduzca los breakdowns gracias a la emisión de alertas para el mantenimiento preventivo, mediante el uso de campañas configurables y reportes de contadores."
      },
      spcsubtitle: "Statistical Process Control Module",
      spc: {
        1: "Mediante este módulo estadístico realice el seguimiento de lotes y productos.",
        2: <span>Esta solución permite relacionar cualquier magnitud de sus procesos. <b>SPC</b> realiza la configuración de productos, parámetros nominales y lotes de producción.</span>,
        3: "Seleccione la variable que desea seguir.",
        4: "Introduzca los parámetros límites.",
        5: "Conéctese directamente al PLC, báscula u otros instrumentos para registrar automáticamente las mediciones clave."
      },
      cenergysubtitle: "See your energy",
      cenergy: {
        1: "KPI de eficiencia energética.",
        2: "Empiece a trabajar en downstream y controle sus activos con esta aplicación de gestión de recursos totalmente escalable.",
        3: "Gestione fuentes de energía como agua, gas u otras, mediante una simple integración de flujo por pulsos."
      },
      getbrochure: "OBTENER BROCHURE",
      datacollection: "Adquisición de Datos",
      dotdescription: "Interfaz con instrumentos y sensores. Entradas analógicas y digitales. Envía datos a nuestro enrutador 4i Dash usando tecnología inalámbrica.",
      dashdescription: "Recopilación de datos de varios 4i DOTS mediante una robusta red inalámbrica. Este dispositivo incluye la recolección, almacenamiento y reenvío de datos. Evita la pérdida de la información debido a la inestabilidad de la red. Transmite paquetes de datos comprimidos al servidor 4i, ya sea local o en la nube.",
      lacdescription: "Dispositivo que se utiliza para alojar servidores OPC y agentes PLC de nuestra plataforma. Soporta protocolos de Siemens, Allen Bradley y Modbus TCP. Posee dos adaptadores de red Ethernet, RS 485, además de conectividad Wi-Fi y 4G.",

      iotbenefits: "Beneficios de nuestros productos IoT",
      goodqualitydata: "Datos reales, decisiones eficientes",
      customreports: "REPORTES PERSONALIZADOS",
      customreportstext: "Mediante la creación de reportes, vistas personalizadas de tendencias, alarmas y gráficos podrá visualizar su información desde cualquier lugar.",
      informationava: "INFORMACIÓN DISPONIBLE LAS 24/7",
      informationavatext: "Visualice sus datos desde el día cero, instalando nuestro hardware IoT o agentes de conexión a PLCs.  Controle las operaciones de su planta desde su smartphone, tablet o computadora.",
      smartdecision: "DECISIONES INTELIGENTES",
      smartdecisiontext: "Con la información obtenida podrá tomar decisiones que le permitirán reducir costos y aumentar su competitividad.",

      contactourexperts: 'CONTACTE A NUESTROS EXPERTOS',
      scheduledemo: 'AGENDE SU DEMO'
      , moreinfo: "Más información"
    },
    pt: {
      dotplc: '4i DOT CLP',
      dataapplications: "ANÁLISE DE DADOS",
      dataapptitle: "A digitalização de dados é fundamental para maximizar os lucros, identificar oportunidades de melhoria e tomar decisões mais eficientes. Com os dados capturados diretamente de suas máquinas e por meio de nossas soluções, você pode saber o status de seus processos em tempo real, dentro e fora da fábrica.",
      oeeasydescr: "Calcula automaticamente o OEE (Overall equipment effectiveness) de seu equipamento e os indicadores de disponibilidade, produtividade e qualidade. Facilita o controle e a análise das paradas de produção. Você poderá tomar decisões mais eficientes graças aos registros históricos.",
      learnmore: "Saiba mais",
      gotowebsite: "Ir para o site",
      eltdescr: "Ferramenta de gerenciamento para manutenção preventiva, com medição real de uso e redução de avarias.",
      cenergydescr: "Permite supervisionar suas fontes de energia com monitoramento on-line do consumo, alertas em caso de desvios ou picos e configuração de medidores virtuais.",
      spcdescr: "Módulo de controle estatístico de processos com rastreamento de lotes e produtos.",
      fiapps: "Aplicações IoT",
      oeeasysubtitle: "Increase your production in less time.",
      oeeasy: {
        1: <span><b>OEEasy</b> calcula e representa graficamente o OEE (Overall Equipment Efficiency) para a análise da produtividade e da eficiência das máquinas/linhas de produção.</span>,
        2: <span><b>OEEasy</b> adquire dados de produção de duas maneiras: Diretamente das máquinas ou da infraestrutura instalada por meio da captura de dados.</span>,
        3: <span><b>OEEasy</b> monitora o status das linhas de produção em tempo real para facilitar a tomada de decisões.</span>
      },
      eltsubtitle: "Equipment Life Tracking",
      elt: {
        1: "Veja o panorama geral e tome medidas preventivas para evitar perdas.",
        2: <span>Solução <b>ELT</b> rastreia automaticamente o funcionamento do seu equipamento e tem a flexibilidade de organizar os dados cronologicamente, por tempo total ou por ciclo de trabalho.</span>,
        3: <span><b>ELT</b> melhora o gerenciamento da manutenção graças ao uso de campanhas de manutenção configuráveis e relatórios contábeis.</span>
      },
      spcsubtitle: "Statistical Process Control Module",
      spc: {
        1: <span>Use o <b>SPC</b> para rastrear lotes e produtos.</span>,
        2: <span>Solução <b>SPC</b> oferece toda a flexibilidade de que você precisa para rastrear suas operações. Para cada produto, linha de produtos ou lote:</span>,
        3: "Selecione as principais variáveis a serem monitoradas.",
        4: "Defina os parâmetros alto e baixo.",
        5: "Conecte-se diretamente a CLPs, balanças de peso ou outros instrumentos para registrar automaticamente as principais medições."
      },
      cenergysubtitle: "See your energy",
      cenergy: {
        1: "KPI para eficiência energética.",
        2: "Comece a trabalhar no sentido downstream e controle seus ativos com esse aplicativo de gerenciamento de recursos totalmente escalável.",
        3: "Gerencie fontes de energia, como água, gás ou outras fontes de energia, por meio da integração simples do fluxo de pulsos."
      },
      getbrochure: "OBTENER BROCHURE",
      datacollection: "Coleta de dados",
      dotdescription: "Interface com instrumentos e sensores de campo. Entradas analógicas e digitais. Envia dados para o nosso roteador 4i Dash usando a tecnologia de malha sem fio.",
      dashdescription: "Concentre dados de vários 4i Dots, uma rede robusta do tipo malha sem fio. Esse dispositivo inclui capacidade de armazenamento e encaminhamento e evita perdas de dados devido à instabilidade da rede. Transmite pacotes de dados compactados para o servidor 4i, local ou baseado em nuvem. Versões Ethernet e Wi-Fi disponíveis.",
      lacdescription: "Dispositivo baseado em Windows usado para hospedar servidores OPC e agentes CLP de 4i Platform. Vários adaptadores de rede para várias camadas de informações. Resolve funções NAT. Protocolos Siemens, Allen-Bradley e ModbusTCP.",

      iotbenefits: "Benefícios dos produtos de IoT",
      goodqualitydata: "Dados reais, decisões eficientes.",
      customreports: "RELATÓRIOS PERSONALIZADOS",
      customreportstext: "Ao criar relatórios, visualizações de tendências personalizadas, alarmes e gráficos, você poderá visualizar suas informações de qualquer lugar.",
      informationava: "INFORMAÇÕES DISPONÍVEIS 24/7",
      informationavatext: "Visualize seus dados desde o dia zero instalando nosso hardware IoT ou agentes de conexão CLP.  Controle as operações de sua fábrica a partir de seu smartphone, tablet ou computador.",
      smartdecision: "DECISÕES INTELIGENTES",
      smartdecisiontext: "Com as informações obtidas, você poderá tomar decisões em nível gerencial para obter redução de custos e melhoria da competitividade.",

      contactourexperts: 'ENTRE EM CONTATO COM NOSSOS ESPECIALISTAS',
      scheduledemo: 'AGENDE UMA DEMONSTRAÇÃO'
      , moreinfo: "Mais informações"
    }
  }
  private altTexts = {
    en: {
      computer: 'oee monitoring software',
      oee: 'oee manufacturing',
      elt: 'preventive maintenance',
      spc: 'spc software',
      cenergy: 'energy efficiency',
      reports: 'custom reports',
      availability: 'information availability',
      smartdecision: 'data driven decision making',
      dot: 'agile manufacturing',
      dash: 'data acquisition system',
      lac: 'data acquisition device'
    },
    es: {
      computer: 'software oee',
      oee: 'fabricacion oee',
      elt: 'mantenimiento predictivo',
      spc: 'software spc',
      cenergy: 'eficiencia de energia',
      reports: 'reportes personalizados',
      availability: 'informacion disponible',
      smartdecision: 'toma de decisiones',
      dot: 'manufactura agil',
      dash: 'sistema de adquisicion de datos',
      lac: 'dispositivo de adquisicion de datos'
    },
    pt: {
      computer: 'software oee',
      oee: 'fabricação oee',
      elt: 'manutenção preventiva',
      spc: 'software spc',
      cenergy: 'eficiência energética',
      reports: 'relatórios personalizados',
      availability: 'informações disponíveis',
      smartdecision: 'tomada de decisão',
      dot: 'fabricação ágil',
      dash: 'sistema de aquisição de dados',
      lac: 'dispositivo de aquisição de dados'
    }
  }

  scrollToAnchor(url) {
    let id = '#' + url;
    var element_to_scroll_to = this.element.querySelector(id);
    element_to_scroll_to.scrollIntoView({ behavior: "smooth" });
  }
  openForm() {
    let modalEl = document.querySelector('contact-modal');
    if (modalEl) {
      modalEl.remove();
    }
    const modal: any = document.createElement('contact-modal');
    modal.visible = true;
    document.body.append(modal);
  }
  render() {
    return (
      <Host>
        <products-banner
          page="dataapplications"
          main_title={this.dictionary[this.applicLang].dataapplications} text={this.dictionary[this.applicLang].dataapptitle}
        ></products-banner>

        <section id="apps-section">
          <div class="apps-section-container">
            <div class="app-oeeasy app-general">
              <div class="oee-app-custom-div">
                <img class="app-oee-screen" src="/assets/oee-monitoring-software-app.png" alt={this.altTexts[this.applicLang].computer} />
              </div>
              <div class="oee-app-custom-div-2">
                <img class="general-app-logo oee" src="/assets/Logos/oeeasy_logo_white.png" alt="OEEasy" />
                <p class="app-info-text oee">{this.dictionary[this.applicLang].oeeasydescr}</p>
                <div class="apps-buttons">


                  <a onClick={() => this.scrollToAnchor('oeeasy-application')} class="learn-more-button" >
                    <div class="blue-app-button large-screen-button">{this.dictionary[this.applicLang].learnmore}</div>
                  </a>


                  <a class="apps-go-to-website" href={this.applicLang == 'en' ? `/oeeasy` : `/${this.applicLang}/oeeasy`} rel="noreferrer">
                    <div class="blue-app-button">{this.dictionary[this.applicLang].gotowebsite}</div>
                  </a>
                  <a class="small-screen-button" onClick={() => this.scrollToAnchor('oeeasy-application')}>
                    <div class="blue-app-button">
                      {this.dictionary[this.applicLang].moreinfo}
                    </div>
                  </a>
                </div>
              </div>
            </div>
            <div class="app-cenergy app-general">
              <div class="app-general-container">
                <img class="general-app-logo" src="/assets/Logos/cenergy_logo_white.png" alt="CEnergy" />
                <p class="app-info-text">{this.dictionary[this.applicLang].cenergydescr}</p>
                <div class="apps-buttons flex-end" >
                  <a onClick={() => this.scrollToAnchor('cenergy-application')} class="learn-more-button" >
                    <div class="blue-app-button large-screen-button">{this.dictionary[this.applicLang].learnmore}</div>
                  </a>
                  <a class="small-screen-button" onClick={() => this.scrollToAnchor('cenergy-application')}>
                    <div class="blue-app-button">
                      {this.dictionary[this.applicLang].moreinfo}
                    </div>
                  </a>
                </div>
              </div>
            </div>
            <div class="app-elt app-general">
              <div class="app-general-container">
                <img class="general-app-logo" src="/assets/Logos/elt_logo_white.png" alt="ELT" />
                <p class="app-info-text">{this.dictionary[this.applicLang].eltdescr}
                </p>
                <div class="apps-buttons flex-end">
                  <a onClick={() => this.scrollToAnchor('elt-application')} class="learn-more-button" >
                    <div class="blue-app-button large-screen-button">{this.dictionary[this.applicLang].learnmore}</div>
                  </a>
                  <a class="small-screen-button" onClick={() => this.scrollToAnchor('elt-application')}>
                    <div class="blue-app-button">
                      {this.dictionary[this.applicLang].moreinfo}
                    </div>
                  </a>
                </div>
              </div>
            </div>
            <div class="app-spc app-general">
              <div class="app-general-container">
                <img class="general-app-logo" src="/assets/Logos/spc_logo_white.png" alt="SPC" />
                <p class="app-info-text">{this.dictionary[this.applicLang].spcdescr}
                </p>
                <div class="apps-buttons flex-end">
                  <a onClick={() => this.scrollToAnchor('spc-application')} class="learn-more-button" >
                    <div class="blue-app-button large-screen-button">{this.dictionary[this.applicLang].learnmore}</div>
                  </a>
                  <a class="small-screen-button" onClick={() => this.scrollToAnchor('spc-application')}>
                    <div class="blue-app-button">
                      {this.dictionary[this.applicLang].moreinfo}
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="oeeasy-application">
          <div class="application-container-left-text">
            <img class="oeeasy-app-title-img application-title-img grid-title" src="/assets/Logos/oeeasy_logo_blue.png" alt="OEEasy" />
            <img class="small-screen-app-image" src="/assets/oee-manufacturing-app-oeeasy.png" alt={this.altTexts[this.applicLang].oee} />
            <div class="small-screen-title">
              <h5>
                {this.dictionary[this.applicLang].fiapps}
              </h5>
              <h4 id="oeeasy-application-title">OEEASY</h4>
            </div>
            <h4 style={{ gridArea: 'subtitle' }} class="application-title-description">
              {this.dictionary[this.applicLang].oeeasysubtitle}
            </h4>
            <div class="solution-description-container">
              <div class="solution-description">
                <img class="grid-icon" src="/assets/icons/SVG/Icono-TickFondoNaranja.svg" />
                <p class="application-text-description">
                  {this.dictionary[this.applicLang].oeeasy[1]}
                </p>
              </div>
              <div class="solution-description">
                <img class="grid-icon" src="/assets/icons/SVG/Icono-TickFondoNaranja.svg" />
                <p class="application-text-description">
                  {this.dictionary[this.applicLang].oeeasy[2]}
                </p>
              </div>
              <div class="solution-description">
                <img class="grid-icon" src="/assets/icons/SVG/Icono-TickFondoNaranja.svg" />
                <p class="application-text-description">
                  {this.dictionary[this.applicLang].oeeasy[3]}
                </p>
              </div>
            </div>
            <img class="application-image" src="/assets/oee-manufacturing-app.png" alt={this.altTexts[this.applicLang].oee} />
            <a class="brochure-button" href={this._route === '/' ? '/docs/Flyer_OEEASY.pdf' : `/${this.applicLang}/docs/Flyer_OEEASY.pdf`} target="_blank"><span>{this.dictionary[this.applicLang].moreinfo}</span>
              <img class="flyer-download" src="/assets/icons/SVG/Icono-DownloadFlyers.svg" alt="download brochure" /></a>
          </div>
        </section>

        <section id="elt-application">
          <div class="application-container-right-text new-layout">
            <img class="application-title-img grid-title" src="/assets/Logos/elt_logo_blue.png" alt="ELT" />
            <img class="small-screen-app-image" src="/assets/predictive-maintenance-app-elt.png" alt={this.altTexts[this.applicLang].elt} />
            <div class="small-screen-title">
              <h5>
                {this.dictionary[this.applicLang].fiapps}
              </h5>
              <h4>ELT</h4>
            </div>
            <h4 style={{ gridArea: 'subtitle' }} class="application-title-description">
              {this.dictionary[this.applicLang].eltsubtitle}
            </h4>
            <div class="solution-description-container">
              <div class="solution-description">
                <img class="grid-icon" src="/assets/icons/SVG/Icono-TickFondoNaranja.svg" />
                <p class="application-text-description" style={{ gridArea: 'text1' }}>
                  {this.dictionary[this.applicLang].elt[1]}
                </p>
              </div>
              <div class="solution-description">
                <img class="grid-icon" src="/assets/icons/SVG/Icono-TickFondoNaranja.svg" />
                <p class="application-text-description" style={{ gridArea: 'text2' }}>
                  {this.dictionary[this.applicLang].elt[2]}
                </p>
              </div>
              <div class="solution-description">
                <img class="grid-icon" src="/assets/icons/SVG/Icono-TickFondoNaranja.svg" />
                <p class="application-text-description" style={{ gridArea: 'text3' }}>
                  {this.dictionary[this.applicLang].elt[3]}
                </p>
              </div>
            </div>
            <img class="application-image" src="/assets/predictive-maintenance-app.png" alt={this.altTexts[this.applicLang].elt} />
            <a class="brochure-button" href={this._route === '/' ? '/docs/Flyer_ELT.pdf' : `/${this.applicLang}/docs/Flyer_ELT.pdf`} target="_blank"><span>{this.dictionary[this.applicLang].moreinfo}</span>
              <img class="flyer-download" src="/assets/icons/SVG/Icono-DownloadFlyers.svg" alt="download brochure" /></a>
          </div>
        </section>

        <section id="spc-application">
          <div class="application-container-left-text">
            <img class="oeeasy-app-title-img application-title-img grid-title" src="/assets/Logos/spc_logo_blue.png" alt="spc" />
            <img class="small-screen-app-image" src="/assets/software-app-spc.png" alt={this.altTexts[this.applicLang].spc} />
            <div class="small-screen-title">
              <h5>
                {this.dictionary[this.applicLang].fiapps}
              </h5>
              <h4>SPC</h4>
            </div>
            <h4 style={{ gridArea: 'subtitle' }} class="application-title-description">
              {this.dictionary[this.applicLang].spcsubtitle}
            </h4>

            <div class="solution-description-container">
              <div class="solution-description">
                <img class="grid-icon" src="/assets/icons/SVG/Icono-TickFondoNaranja.svg" />
                <p class="application-text-description">
                  {this.dictionary[this.applicLang].spc[1]}
                </p>
              </div>
              <div class="solution-description">
                <img class="grid-icon" src="/assets/icons/SVG/Icono-TickFondoNaranja.svg" />
                <p class="application-text-description">
                  {this.dictionary[this.applicLang].spc[2]}
                  <br /> 1) {this.dictionary[this.applicLang].spc[3]}
                  <br /> 2) {this.dictionary[this.applicLang].spc[4]}
                  <br /> 3) {this.dictionary[this.applicLang].spc[5]}
                </p>
              </div>

            </div>
            <img class="application-image" src="/assets/spc-software-app.png" alt={this.altTexts[this.applicLang].spc} />
            <a class="brochure-button" href={this._route === '/' ? '/docs/Flyer_SPC.pdf' : `/${this.applicLang}/docs/Flyer_SPC.pdf`} target="_blank">
              <span>{this.dictionary[this.applicLang].moreinfo}</span>
              <img class="flyer-download" src="/assets/icons/SVG/Icono-DownloadFlyers.svg" alt="download brochure" /></a>
          </div>
        </section>
        <section id="cenergy-application">
          <div class="application-container-right-text new-layout">
            <img class="application-title-img grid-title" src="/assets/Logos/cenergy_logo_blue.png" alt="CEnergy" />
            <img class="small-screen-app-image" src="/assets/energy-efficiency-measurement-app-cenergy.png" alt={this.altTexts[this.applicLang].cenergy} />
            <div class="small-screen-title">
              <h5>
                {this.dictionary[this.applicLang].fiapps}
              </h5>
              <h4>CENERGY</h4>
            </div>
            <h4 style={{ gridArea: 'subtitle' }} class="application-title-description">
              {this.dictionary[this.applicLang].cenergysubtitle}
            </h4>
            <div class="solution-description-container">
              <div class="solution-description">
                <img class="grid-icon" src="/assets/icons/SVG/Icono-TickFondoNaranja.svg" />
                <p class="application-text-description" style={{ gridArea: 'text1' }}>
                  {this.dictionary[this.applicLang].cenergy[1]}
                </p>
              </div>
              <div class="solution-description">
                <img class="grid-icon" src="/assets/icons/SVG/Icono-TickFondoNaranja.svg" />
                <p class="application-text-description" style={{ gridArea: 'text2' }}>
                  {this.dictionary[this.applicLang].cenergy[2]}
                </p>
              </div>
              <div class="solution-description">
                <img class="grid-icon" src="/assets/icons/SVG/Icono-TickFondoNaranja.svg" />
                <p class="application-text-description" style={{ gridArea: 'text3' }}>
                  {this.dictionary[this.applicLang].cenergy[3]}
                </p>
              </div>
            </div>

            <img class="application-image" src="/assets/energy-efficiency-measurement-app.png" alt={this.altTexts[this.applicLang].cenergy} />
            <a class="brochure-button" href={this._route === '/' ? '/docs/Flyer_CENERGY.pdf' : `/${this.applicLang}/docs/Flyer_CENERGY.pdf`} target="_blank">
              <span>{this.dictionary[this.applicLang].moreinfo}</span>
              <img class="flyer-download" src="/assets/icons/SVG/Icono-DownloadFlyers.svg" alt="download brochure" /></a>
          </div>
        </section>

        <trio-display dotted={true} main_title={this.dictionary[this.applicLang].goodqualitydata} sub_title={this.dictionary[this.applicLang].iotbenefits}>
          <hover-card slot="first-card" switch_color={true} card_id="custom-reports-card">
            <div slot="small-screen-info">
              <div class="small-card-icon">
                <img src="/assets/icons/SVG/custom-reports-icon.svg" alt={this.altTexts[this.applicLang].reports} />
              </div>
              <div class="small-card-description">{this.dictionary[this.applicLang].customreports}</div>
            </div>
            <div slot="main-card-info">
              <div class="main-item">
                <img src="/assets/icons/SVG/custom-reports-icon.svg" alt={this.altTexts[this.applicLang].reports} />
              </div>
              <div class="main-subtitle">{this.dictionary[this.applicLang].customreports}</div>
            </div>
            <div slot="secondary-card-info">
              <h4>{this.dictionary[this.applicLang].customreports}</h4>
              <p>{this.dictionary[this.applicLang].customreportstext}</p>
            </div>
          </hover-card>
          <hover-card slot="second-card" switch_color={true} card_id="information-card">

            <div slot="small-screen-info">
              <div class="small-card-icon">
                <img src="/assets/icons/SVG/information-availability-icon.svg" alt={this.altTexts[this.applicLang].availability} />
              </div>
              <div class="small-card-description">{this.dictionary[this.applicLang].informationava}</div>
            </div>

            <div slot="main-card-info">
              <div class="main-item">
                <img src="/assets/icons/SVG/information-availability-icon.svg" alt={this.altTexts[this.applicLang].availability} />
              </div>
              <div class="main-subtitle">{this.dictionary[this.applicLang].informationava}</div>
            </div>
            <div slot="secondary-card-info">
              <h4>{this.dictionary[this.applicLang].informationava}</h4>
              <p>{this.dictionary[this.applicLang].informationavatext}</p>
            </div>
          </hover-card>
          <hover-card slot="third-card" switch_color={true} card_id="smart-decision-card">

            <div slot="small-screen-info">
              <div class="small-card-icon">
                <img src="/assets/icons/SVG/data-driven-decision-making-icon.svg" alt={this.altTexts[this.applicLang].smartdecision} />
              </div>
              <div class="small-card-description">{this.dictionary[this.applicLang].smartdecision}</div>
            </div>

            <div slot="main-card-info">
              <div class="main-item">
                <img src="/assets/icons/SVG/data-driven-decision-making-icon.svg" alt={this.altTexts[this.applicLang].smartdecision} />
              </div>
              <div class="main-subtitle">{this.dictionary[this.applicLang].smartdecision}</div>
            </div>
            <div slot="secondary-card-info" >
              <h4>{this.dictionary[this.applicLang].smartdecision}</h4>
              <p>{this.dictionary[this.applicLang].smartdecisiontext}</p>
            </div>
          </hover-card>
        </trio-display>
        <div style={{ width: '100%', overflow: 'hidden' }}>
          <carousel-component _lang={this.applicLang}>
            <div slot="carousel-slot">
              <input type="radio" name="position" class="hide-input" value="1" checked />
              <input type="radio" name="position" class="hide-input" value="2" />
              <input type="radio" name="position" class="hide-input" value="3" />

              <div id="carousel">
                <div class="item">
                  <slide-item imagename='agile-manufacturing-product-data-specs-2' _link={this._route === '/' ? '/data-collection' : `/${this.applicLang}/data-collection`} subtitle={this.dictionary[this.applicLang].datacollection} _title={this.dictionary[this.applicLang].dotplc}
                    description={this.dictionary[this.applicLang].dotdescription} altText={this.altTexts[this.applicLang].dot}>
                  </slide-item>
                </div>
                <div class="item">
                  <slide-item imagename='real-time-data-processing-product-data-specs-2' _link={this._route === '/' ? '/data-collection' : `/${this.applicLang}/data-collection`} subtitle={this.dictionary[this.applicLang].datacollection} _title='4i DASH'
                    description={this.dictionary[this.applicLang].dashdescription} altText={this.altTexts[this.applicLang].dash}>
                  </slide-item>
                </div>
                <div class="item">
                  <slide-item imagename='iot-hardware-product-data-specs-2' _link={this._route === '/' ? '/data-collection' : `/${this.applicLang}/data-collection`} subtitle={this.dictionary[this.applicLang].datacollection} _title='4i MicroLAC'
                    description={this.dictionary[this.applicLang].lacdescription} altText={this.altTexts[this.applicLang].lac}>
                  </slide-item>
                </div>
              </div>
            </div>
          </carousel-component>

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


        <section class="info" style={{ margin: '3.5rem 0' }}>
          <h4 style={{ textAlign: 'center' }}>{this.dictionary[this.applicLang].contactourexperts}</h4>
          {
            this.applicLang == 'en' ?
              <div class="demo-button" onClick={() => this.openForm()}>{this.dictionary[this.applicLang].scheduledemo}</div>
              :
              <div class="demo-button">
                <a target='_blank' href='https://meetings.hubspot.com/julian-emanuel/julian-emanueldemo-4i-oeeasy?uuid=d590351f-43a8-440b-8f3f-60268f318d9d'>
                  <div class="">{this.dictionary[this.applicLang].scheduledemo}</div>
                </a>
              </div>
          }

        </section>

        <footer-component _lang={this.applicLang}>
        </footer-component>
      </Host>
    );
  }

}
