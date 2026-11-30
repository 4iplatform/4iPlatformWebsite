import { Component, Host, h, Prop } from '@stencil/core';

@Component({
  tag: 'rigi-page',
  styleUrl: 'rigi-page.css',
})
export class RigiPage {
  @Prop() rigiLang: string = "es";

  private meetUrl = 'https://4iplatform.com/meet';
  private fluxbeeUrl = 'https://fluxbee.ai/';
  private successStoriesUrl = 'https://landing.4iplatform.com/casos-de-exito';

  private dictionary = {
    es: {
      bannertitle: "TECNOLOGÍA INDUSTRIAL PARA PROYECTOS RIGI",
      bannertext: "Datos simples, decisiones inteligentes: eficiencia, energía y trazabilidad para las operaciones de energía, petróleo y gas, y para su cadena de proveedores.",
      meeting: "AGENDE UNA REUNIÓN",

      whoweare: "Quiénes somos",
      whowearetitle: "TECNOLOGÍA PROPIA Y RESPALDO LOCAL",
      whoweare1: <p><b>4i Platform</b> (razón social <b>Ampexa S.A.</b>) es una empresa argentina que desarrolla hardware, software y servicios en la nube para digitalizar operaciones industriales. Capturamos los datos directamente de los equipos y los convertimos en información para decidir sobre eficiencia, energía, mantenimiento y calidad.</p>,
      whoweare2: <p>Contamos con un equipo con más de veinte años de experiencia en automatización y tecnología industrial y, desde 2014, nos especializamos en la adquisición, el procesamiento y el análisis de datos de planta.</p>,

      customers: "+98 CLIENTES",
      countries: "+18 PAÍSES",
      partners: "+10 SOCIOS Y REVENDEDORES",
      roi: "RETORNO DE LA INVERSIÓN <7 MESES",

      energy: "Energía, petróleo y gas",
      energytitle: "LOS MISMOS DESAFÍOS DE LA INDUSTRIA PESADA",
      energytext: <p>Nuestra trayectoria viene de la <b>industria pesada, la metalurgia y la manufactura</b>. Los grandes proyectos de energía, petróleo y gas comparten sus desafíos: equipos críticos, operación continua, alto consumo energético y exigencia de calidad. Así se aplican nuestras soluciones:</p>,
      operationtitle: "EN LA OPERACIÓN",
      operationtext: "Plantas de tratamiento y compresión, estaciones de bombeo y generación: monitoreo remoto de los equipos, consumos de electricidad, gas y agua (CEnergy) y mantenimiento según las horas de uso reales de bombas, motores y compresores (ELT). Si se corta la conexión, los equipos guardan los datos y los envían cuando vuelve.",
      supplytitle: "EN LA CADENA DE PROVEEDORES",
      supplytext: "Fabricantes de caños, válvulas, recipientes y equipos: más producción con las mismas máquinas (OEEasy), calidad demostrada con datos y seguimiento de lotes (SPC), y trazabilidad de materiales y activos en almacenes (WMS).",

      how: "Cómo funciona",
      howtitle: "DEL EQUIPO AL TABLERO EN TRES PASOS",
      steps: [
        { icon: "Icono-OpenConnectivity.svg", title: "1. ADQUIRIR", text: "Capturamos los datos de los equipos en tiempo real con nuestros módulos 4i DOT y 4i DASH, o por conexión directa a los PLC existentes." },
        { icon: "file-security-icon.svg", title: "2. PROCESAR", text: "La información viaja de forma segura a la nube, aun con una conexión a internet inestable. También puede procesarse en servidores locales." },
        { icon: "analyze-data-and-oee-reports-icon.svg", title: "3. ANALIZAR", text: "Tableros, mímicos y reportes a medida, con alertas ante desvíos, disponibles desde cualquier navegador o celular." },
      ],

      solutions: "Soluciones",
      solutionstitle: "UNA PLATAFORMA, CINCO SOLUCIONES",
      products: [
        {
          logo: "oeeasy-logo-negative.png", name: "OEEasy", sub: "EFECTIVIDAD TOTAL DE LOS EQUIPOS",
          items: [
            "Calcula automáticamente el OEE según disponibilidad, rendimiento y calidad.",
            "Registra motivos y tiempos de parada y detecta cuellos de botella.",
            "Toma los datos del PLC o de sensores, sin carga manual.",
          ],
          doc: "/es/docs/Ficha_OEEasy.pdf",
        },
        {
          logo: "cenergy-logo-negative.png", name: "CEnergy", sub: "GESTIÓN DE ENERGÍA",
          items: [
            "Supervisa en tiempo real electricidad, agua, gas y aire, entre otras fuentes.",
            "Mide potencia eléctrica y caudales con instrumentos de salida 4-20 mA o 0-10 V.",
            "Alertas ante desvíos y reportes de consumo por hora y por día.",
          ],
          doc: "/es/docs/Ficha_CEnergy.pdf",
        },
        {
          logo: "elt-logo-negative.png", name: "ELT", sub: "MANTENIMIENTO PREVENTIVO",
          items: [
            "Sigue el ciclo de vida de cada máquina y de sus componentes críticos: motores, bombas, moldes.",
            "Cuenta el tiempo de uso y emite una alerta al llegar al límite definido.",
            "Reduce las paradas no planificadas.",
          ],
          doc: "/es/docs/Ficha_ELT.pdf",
        },
        {
          logo: "spc-logo-negative.png", name: "SPC", sub: "CONTROL ESTADÍSTICO DE PROCESOS",
          items: [
            "Controla variables del proceso como temperatura, humedad o peso.",
            "Límites configurables, gráficos de control y alertas cuando una variable sale de control.",
            "Seguimiento de lotes y productos, con registro histórico.",
          ],
          doc: "/es/docs/Ficha_SPC.pdf",
        },
        {
          logo: "wms-logo-negative.png", name: "WMS", sub: "ALMACENES Y ACTIVOS",
          items: [
            "Gestiona el inventario y los activos en tiempo real, en múltiples almacenes.",
            "Detección por RFID y operaciones manuales con códigos QR o de barras.",
            "Trazabilidad completa y conexión por API con sistemas externos.",
          ],
          doc: "/es/docs/Ficha_WMS.pdf",
        },
      ],
      toolstitle: "HERRAMIENTAS DE LA PLATAFORMA",
      toolssub: "REPORTES E INTEGRACIÓN A MEDIDA",
      tools: [
        "Dashboard Builder: paneles e informes propios, con integración con Power BI.",
        "Mimic Builder: pantallas, mímicos y tableros compartidos vía web.",
        "Logic Builder: scripts para detectar eventos personalizados.",
        "Conexión con el ERP mediante API.",
      ],
      datasheet: "DESCARGAR FICHA",
      catalog: "DESCARGAR CATÁLOGO",

      fluxbeetitle: "FLUXBEE: FUERZA DE TRABAJO DIGITAL",
      fluxbeetext: "Nuestra plataforma de agentes de inteligencia artificial, basada en una plataforma open source. Los agentes entienden una consulta, buscan la información, ejecutan tareas reales en los canales, sistemas y herramientas de la empresa, y registran cada interacción, las 24 horas. Se integran con ERP, CRM, Excel, Power BI y bases de datos.",
      fluxbeelink: "CONOCER FLUXBEE",

      hardware: "Hardware propio",
      hardwaretitle: "CONEXIÓN A EQUIPOS NUEVOS Y EXISTENTES",
      hardwaretext: <p>Si la máquina tiene PLC, tomamos la señal de ahí. Si no lo tiene, instalamos un módulo que cuenta y detecta las paradas. Conviven equipos nuevos y antiguos en el mismo tablero.</p>,
      devices: [
        {
          image: "DataCollection-Dot.png", name: "4i DOT", sub: "UNIDAD DE ADQUISICIÓN INALÁMBRICA",
          items: [
            "8 entradas digitales de 24 VCC, 4 entradas analógicas (0-10 V y 0-20 mA) y 4 salidas digitales.",
            "Red de malla inalámbrica de 2,4 GHz, función PLC programable y batería de resguardo.",
          ],
        },
        {
          image: "DataCollection-Dash.png", name: "4i DASH", sub: "GATEWAY IoT INALÁMBRICO",
          items: [
            "Recolecta los datos de hasta 5 DOT, los almacena y los reenvía a la nube sin perder información.",
            "Versiones Wi-Fi, 4G y Ethernet. Gabinete IP64.",
          ],
        },
        {
          image: "DataCollection-Lac.png", name: "MicroLAC", sub: "AGENTE DE ADQUISICIÓN LOCAL",
          items: [
            "Aloja servidores OPC y agentes de PLC: Siemens, Allen Bradley, Modbus TCP/RTU y OPC UA.",
            "Dos puertos Ethernet, RS485, Wi-Fi y 4G.",
          ],
        },
      ],
      hardwaredoc: "DESCARGAR FICHA DE HARDWARE",

      results: "Resultados",
      resultstitle: "MEJORAS MEDIDAS POR NUESTROS USUARIOS",
      figures: [
        { value: "+24%", text: "en la efectividad total de los equipos (OEE)" },
        { value: "-16%", text: "en la cantidad de productos defectuosos" },
        { value: "+10%", text: "en la capacidad de producción" },
      ],
      figuresnote: "Resultados de los usuarios de OEEasy luego de 3 a 4 meses de uso.",
      cases: [
        { sector: "ALIMENTOS Y BEBIDAS", name: "Aguas del Sur", text: "+60% de capacidad de producción y +34% de actividad total de los equipos.", doc: "/es/docs/Caso_Aguas_del_Sur.pdf" },
        { sector: "BIOTECNOLOGÍA", name: "Biogénesis Bagó", text: "Pasó de medir por lote y por día a medir por unidad y por minuto, y redujo los tiempos de parada.", doc: "/es/docs/Caso_Biogenesis_Bago.pdf" },
        { sector: "TEXTIL", name: "PTM", text: "+44% de OEE en la línea y 41% menos de demoras de máquina.", doc: "/es/docs/Caso_PTM.pdf" },
        { sector: "MATERIALES DE CONSTRUCCIÓN", name: "Premecol", text: "+25% de producción y +12% de tiempo activo de máquina.", doc: "/es/docs/Caso_Premecol.pdf" },
      ],
      casedoc: "VER CASO",
      clients: "ALGUNOS DE NUESTROS CLIENTES",

      experience: "Experiencia",
      experiencetitle: "INDUSTRIAS EN LAS QUE TRABAJAMOS",
      heavytitle: "INDUSTRIA PESADA Y METALES",
      heavytext: "La experiencia del equipo viene de la automatización y los sistemas de planta para la industria metalúrgica, en Argentina y en el exterior, junto a AustralTek, empresa del mismo grupo.",
      manufacturingtitle: "MANUFACTURA",
      manufacturingtext: "Con OEEasy medimos la eficiencia de líneas de producción de alimentos y bebidas, farmacéutica, química, automotriz, envases y materiales de construcción.",
      industries: [
        { icon: "metallurgical-industry-icon.svg", name: "Metalúrgica" },
        { icon: "chemical-industry-icon.svg", name: "Química" },
        { icon: "iiot-manufacturing-icon.svg", name: "Manufactura" },
        { icon: "iot-for-food-proccessing-icon.svg", name: "Alimentos y Bebidas" },
        { icon: "pharmaceutical-manufacturing-icon.svg", name: "Farmacéutica" },
        { icon: "automotive-industry-icon.svg", name: "Automotriz" },
        { icon: "building-materials-industry-icon.svg", name: "Materiales de construcción" },
        { icon: "contrainer-and-packaging-icon.svg", name: "Envases y Contenedores" },
      ],

      why: "Por qué 4i Platform",
      whytitle: "UN PROVEEDOR LOCAL CON TECNOLOGÍA PROBADA",
      reasons: [
        "Empresa argentina, con razón social Ampexa S.A.",
        "Tecnología propia: hardware, software y servicios en la nube.",
        "Se conecta a lo que ya existe: PLC, instrumentos, sensores, ERP y Power BI.",
        "Suscripción SaaS o licencia on-premise con procesamiento local, con o sin réplica en la nube.",
        "Fácil de instalar, con acceso desde el navegador y el celular (Android e iOS).",
        "Retorno de la inversión en menos de 7 meses.",
      ],

      contact: "Contacto",
      contacttitle: "HABLEMOS DE SU PROYECTO",
      contacttext: "Coordinemos una reunión para conocer su operación y mostrarle cómo podemos sumar.",
      successstories: "VER CASOS DE ÉXITO",
    },
  };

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
    "wega",
  ];

  private renderList(items: string[]) {
    return (
      <ul class="rigi-list">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    );
  }

  private renderDownload(href: string, label: string, external = false) {
    return (
      <a class="rigi-link" target="_blank" rel={external ? "noreferrer" : undefined} href={href}>
        <img src={`/assets/icons/SVG/${external ? "Icono-ArrowFront.svg" : "Icono-Download.svg"}`} alt="" />
        <span>{label}</span>
      </a>
    );
  }

  render() {
    const lang = this.dictionary[this.rigiLang] ? this.rigiLang : 'es';
    const t = this.dictionary[lang];
    return (
      <Host>
        <div id="rigi-banner">
          <div class="rigi-banner-container in-down">
            <div class="rigi-banner-text">
              <h1>{t.bannertitle}</h1>
              <p>{t.bannertext}</p>
              <div class="rigi-banner-button">
                <a target="_blank" href={this.meetUrl}>{t.meeting}</a>
              </div>
            </div>
          </div>
        </div>

        <section class="rigi-section rigi-dotbg">
          <div class="rigi-content">
            <h5>{t.whoweare}</h5>
            <h4>{t.whowearetitle}</h4>
            <div class="rigi-text">
              {t.whoweare1}
              {t.whoweare2}
            </div>
          </div>
        </section>

        <section class="rigi-section rigi-statsbg">
          <div class="rigi-content">
            <div class="rigi-stats">
              <div class="rigi-stat">
                <img src="/assets/icons/SVG/our-customers-upgrade-services.svg" alt="" />
                <div>{t.customers}</div>
              </div>
              <div class="rigi-stat">
                <img src="/assets/icons/SVG/bases-in-12-countries.svg" alt="" />
                <div>{t.countries}</div>
              </div>
              <div class="rigi-stat">
                <img src="/assets/icons/SVG/technology-resellers-and-partners.svg" alt="" />
                <div>{t.partners}</div>
              </div>
              <div class="rigi-stat">
                <img src="/assets/icons/SVG/roi-return-on-investment-in-less-than-seven-months.svg" alt="" />
                <div>{t.roi}</div>
              </div>
            </div>
          </div>
        </section>

        <section class="rigi-section rigi-graybg">
          <div class="rigi-content">
            <h5>{t.energy}</h5>
            <h4>{t.energytitle}</h4>
            <div class="rigi-text">{t.energytext}</div>
            <div class="rigi-columns">
              <div class="rigi-column">
                <div class="rigi-column-title">{t.operationtitle}</div>
                <p>{t.operationtext}</p>
              </div>
              <div class="rigi-column">
                <div class="rigi-column-title">{t.supplytitle}</div>
                <p>{t.supplytext}</p>
              </div>
            </div>
          </div>
        </section>

        <section class="rigi-section rigi-dotbg">
          <div class="rigi-content">
            <h5>{t.how}</h5>
            <h4>{t.howtitle}</h4>
            <div class="rigi-cards">
              {t.steps.map((item) => (
                <div class="rigi-card" key={item.title}>
                  <img src={`/assets/icons/SVG/${item.icon}`} alt="" />
                  <div class="rigi-card-title">{item.title}</div>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section class="rigi-section rigi-graybg">
          <div class="rigi-content">
            <h5>{t.solutions}</h5>
            <h4>{t.solutionstitle}</h4>
            <div class="rigi-cards">
              {t.products.map((item) => (
                <div class="rigi-card rigi-product" key={item.name}>
                  <img class="rigi-product-logo" src={`/assets/Logos/${item.logo}`} alt={item.name} />
                  <div class="rigi-card-title">{item.sub}</div>
                  {this.renderList(item.items)}
                  {this.renderDownload(item.doc, t.datasheet)}
                </div>
              ))}
              <div class="rigi-card rigi-product">
                <div class="rigi-product-name">{t.toolstitle}</div>
                <div class="rigi-card-title">{t.toolssub}</div>
                {this.renderList(t.tools)}
                {this.renderDownload("/es/docs/Catalogo_4iPlatform_Soluciones.pdf", t.catalog)}
              </div>
              <div class="rigi-card wide">
                <img src="/assets/icons/SVG/innovative-technology-icon.svg" alt="" />
                <div>
                  <div class="rigi-card-title">{t.fluxbeetitle}</div>
                  <p>{t.fluxbeetext}</p>
                  {this.renderDownload(this.fluxbeeUrl, t.fluxbeelink, true)}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="rigi-section rigi-dotbg">
          <div class="rigi-content">
            <h5>{t.hardware}</h5>
            <h4>{t.hardwaretitle}</h4>
            <div class="rigi-text">{t.hardwaretext}</div>
            <div class="rigi-cards">
              {t.devices.map((item) => (
                <div class="rigi-card rigi-device" key={item.name}>
                  <img class="rigi-device-image" loading="lazy" src={`/assets/${item.image}`} alt={item.name} />
                  <div class="rigi-product-name">{item.name}</div>
                  <div class="rigi-card-title">{item.sub}</div>
                  {this.renderList(item.items)}
                </div>
              ))}
            </div>
            <div class="rigi-section-link">
              {this.renderDownload("/es/docs/Flyer_DOT_DASH_MicroLAC_ES.pdf", t.hardwaredoc)}
            </div>
          </div>
        </section>

        <section class="rigi-section rigi-graybg">
          <div class="rigi-content">
            <h5>{t.results}</h5>
            <h4>{t.resultstitle}</h4>
            <div class="rigi-figures">
              {t.figures.map((item) => (
                <div class="rigi-figure" key={item.value}>
                  <div class="rigi-figure-value">{item.value}</div>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
            <p class="rigi-note">{t.figuresnote}</p>
            <div class="rigi-cases">
              {t.cases.map((item) => (
                <div class="rigi-card rigi-case" key={item.name}>
                  <div class="rigi-case-sector">{item.sector}</div>
                  <div class="rigi-product-name">{item.name}</div>
                  <p>{item.text}</p>
                  {this.renderDownload(item.doc, t.casedoc)}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section class="rigi-section rigi-dotbg">
          <div class="rigi-content">
            <h5>{t.experience}</h5>
            <h4>{t.experiencetitle}</h4>
            <div class="rigi-columns">
              <div class="rigi-column">
                <div class="rigi-column-title">{t.heavytitle}</div>
                <p>{t.heavytext}</p>
              </div>
              <div class="rigi-column">
                <div class="rigi-column-title">{t.manufacturingtitle}</div>
                <p>{t.manufacturingtext}</p>
              </div>
            </div>
            <div class="rigi-industries">
              {t.industries.map((item) => (
                <div class="rigi-industry" key={item.name}>
                  <img src={`/assets/icons/SVG/${item.icon}`} alt="" />
                  <div>{item.name}</div>
                </div>
              ))}
            </div>
          </div>
          <div class="rigi-clients-title">{t.clients}</div>
          <div class="rigi-marquee">
            {[1, 2].map((copy) => (
              <div class="rigi-marquee-content" key={copy}>
                {this.clientsList.map((client) => (
                  <div class="rigi-marquee-tag">
                    <picture>
                      <source type="image/webp" srcSet={`/assets/clients-logos/color/webp/${client}-small.webp`} media="(max-width: 767px)" />
                      <source type="image/webp" srcSet={`/assets/clients-logos/color/webp/${client}.webp`} />
                      <img width="200" height="200" loading="lazy" src={`/assets/clients-logos/color/${client}.png`} alt={client} />
                    </picture>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section class="rigi-section rigi-graybg">
          <div class="rigi-content">
            <h5>{t.why}</h5>
            <h4>{t.whytitle}</h4>
            <ul class="rigi-reasons">
              {t.reasons.map((reason) => (
                <li key={reason}>
                  <img src="/assets/icons/SVG/Icono-TickFondoNaranja.svg" alt="" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section class="rigi-section rigi-contact">
          <div class="rigi-content">
            <h5>{t.contact}</h5>
            <h4>{t.contacttitle}</h4>
            <p class="rigi-contact-text">{t.contacttext}</p>
            <p class="rigi-contact-data">
              <b>4i Platform · Ampexa S.A.</b><br />
              Manuel Ugarte 1667, CABA<br />
              <a href="mailto:info@4iplatform.com">info@4iplatform.com</a>
            </p>
            <div class="rigi-buttons">
              <a class="rigi-button orange" target="_blank" href={this.meetUrl}>{t.meeting}</a>
              <a class="rigi-button" target="_blank" href="/es/docs/Catalogo_4iPlatform_Soluciones.pdf">{t.catalog}</a>
              <a class="rigi-button" target="_blank" rel="noreferrer" href={this.successStoriesUrl}>{t.successstories}</a>
            </div>
          </div>
        </section>

        <footer-component _lang={lang}>
        </footer-component>
      </Host>
    );
  }

}
