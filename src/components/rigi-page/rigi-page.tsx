import { Component, Host, h, Prop } from '@stencil/core';

@Component({
  tag: 'rigi-page',
  styleUrl: 'rigi-page.css',
})
export class RigiPage {
  @Prop() rigiLang: string = "es";

  private meetUrl = 'https://4iplatform.com/meet';

  private dictionary = {
    es: {
      bannertitle: "TECNOLOGÍA INDUSTRIAL PARA PROYECTOS RIGI",
      bannertext: "Datos simples, decisiones inteligentes: eficiencia, energía y trazabilidad para las operaciones de energía, petróleo y gas, y para su cadena de proveedores.",
      meeting: "AGENDE UNA REUNIÓN",

      whoweare: "Quiénes somos",
      whowearetitle: "TECNOLOGÍA PROPIA Y RESPALDO LOCAL",
      whoweare1: <p><b>4i Platform</b> (razón social <b>Ampexa S.A.</b>) es una empresa argentina que desarrolla hardware, software y servicios en la nube para digitalizar operaciones industriales. Capturamos los datos directamente de los equipos y los convertimos en información para decidir sobre eficiencia, energía, mantenimiento y calidad.</p>,
      whoweare2: <p>Contamos con un equipo con más de veinte años de experiencia en automatización y tecnología industrial y, desde 2014, nos especializamos en la adquisición, el procesamiento y el análisis de datos de planta.</p>,
      whoweare3: <p>Nuestra trayectoria en <b>industria pesada</b> viene de <b>AustralTek</b>, una empresa de 4i Platform dedicada a la ingeniería para la industria metalúrgica: ingeniería eléctrica, automatización, sistemas de Nivel 2 y MES, HMI/SCADA y puesta en marcha.</p>,

      customers: "+98 CLIENTES",
      countries: "+18 PAÍSES",
      partners: "+10 SOCIOS Y REVENDEDORES",
      roi: "RETORNO DE LA INVERSIÓN <7 MESES",

      whatwedo: "Qué aportamos",
      whatwedotitle: "INFORMACIÓN CONFIABLE PARA OPERAR MEJOR",
      solutions: [
        { icon: "Icono-RemoteMonitoring.svg", title: "MONITOREO 24/7", text: "Estado de equipos y procesos en tiempo real, dentro y fuera de la planta." },
        { icon: "gain-oee-reports-icon.svg", title: "EFICIENCIA DE ACTIVOS", text: "OEEasy calcula disponibilidad, productividad y calidad, y registra cada parada para analizar sus causas." },
        { icon: "Icono-CostReduction.svg", title: "GESTIÓN DE ENERGÍA", text: "CEnergy supervisa los consumos de electricidad, agua y gas, con alertas ante desvíos o picos." },
        { icon: "information-availability-icon.svg", title: "MANTENIMIENTO PREVENTIVO", text: "ELT sigue el uso real de cada equipo y emite alertas para reducir las paradas imprevistas." },
        { icon: "custom-reports-icon.svg", title: "CALIDAD Y TRAZABILIDAD", text: "SPC realiza el control estadístico de procesos, con seguimiento de lotes y productos." },
        { icon: "Icono-OpenConnectivity.svg", title: "INTEGRACIÓN ABIERTA", text: "Conexión a PLCs, instrumentos y sistemas existentes. Protocolos de Siemens, Allen Bradley y Modbus TCP." },
      ],

      fluxbeetitle: "FLUXBEE: INTELIGENCIA ARTIFICIAL APLICADA",
      fluxbeetext: "Nuestra plataforma de fuerza de trabajo digital integra agentes autónomos de inteligencia artificial que ejecutan tareas operativas y comerciales de forma continua, conectando los procesos y datos de la empresa con sus canales de gestión y comunicación.",

      energy: "Energía, petróleo y gas",
      energytitle: "LOS MISMOS DESAFÍOS DE LA INDUSTRIA PESADA",
      energytext: <p>Nuestra trayectoria viene de la <b>industria pesada, la metalurgia y la manufactura</b>. Los grandes proyectos de energía, petróleo y gas comparten sus desafíos: equipos críticos, operación continua, alto consumo energético y exigencia de calidad.</p>,
      operationtitle: "EN LA OPERACIÓN",
      operationtext: "Plantas de procesamiento y compresión, estaciones de bombeo y parques de generación: disponibilidad de los equipos, consumo de energía y mantenimiento según el uso real.",
      supplytitle: "EN LA CADENA DE PROVEEDORES",
      supplytext: "Fabricantes de caños, válvulas, recipientes y equipos que necesitan producir más, cumplir plazos y demostrar calidad con datos.",

      experience: "Experiencia",
      experiencetitle: "INDUSTRIAS EN LAS QUE TRABAJAMOS",
      heavytitle: "INDUSTRIA PESADA Y METALES",
      heavytext: "Más de 70 proyectos de AustralTek en acerías, líneas de terminación y sistemas de Nivel 2, en Argentina, Estados Unidos, México, Brasil, India y Europa.",
      heavyrefs: "Referencias en Argentina: Ternium, Aluar, Acerbrag, Gonvarri y Ferrosider. En el exterior: Nucor, Steel Dynamics, SSAB, ArcelorMittal y Constellium, entre otros.",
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
      clients: "ALGUNOS DE NUESTROS CLIENTES",

      why: "Por qué 4i Platform",
      whytitle: "UN PROVEEDOR LOCAL CON TECNOLOGÍA PROBADA",
      reasons: [
        "Empresa argentina, con razón social Ampexa S.A.",
        "Tecnología propia: hardware, software y servicios en la nube.",
        "Fácil de instalar, con datos disponibles desde el primer día.",
        "Modalidad SaaS o instalación en sitio (on-premise).",
        "Retorno de la inversión en menos de 7 meses.",
      ],

      contact: "Contacto",
      contacttitle: "HABLEMOS DE SU PROYECTO",
      contacttext: "Coordinemos una reunión para conocer su operación y mostrarle cómo podemos sumar.",
      brochure: "DESCARGAR PRESENTACIÓN",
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
              {t.whoweare3}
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

        <section class="rigi-section rigi-dotbg">
          <div class="rigi-content">
            <h5>{t.whatwedo}</h5>
            <h4>{t.whatwedotitle}</h4>
            <div class="rigi-cards">
              {t.solutions.map((item) => (
                <div class="rigi-card" key={item.title}>
                  <img src={`/assets/icons/SVG/${item.icon}`} alt="" />
                  <div class="rigi-card-title">{item.title}</div>
                  <p>{item.text}</p>
                </div>
              ))}
              <div class="rigi-card wide">
                <img src="/assets/icons/SVG/innovative-technology-icon.svg" alt="" />
                <div>
                  <div class="rigi-card-title">{t.fluxbeetitle}</div>
                  <p>{t.fluxbeetext}</p>
                </div>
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
            <h5>{t.experience}</h5>
            <h4>{t.experiencetitle}</h4>
            <div class="rigi-columns">
              <div class="rigi-column">
                <div class="rigi-column-title">{t.heavytitle}</div>
                <p>{t.heavytext}</p>
                <p class="rigi-refs">{t.heavyrefs}</p>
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
              <a class="rigi-button" target="_blank" href="/es/docs/Flyer_4iPlatform.pdf">{t.brochure}</a>
              <a class="rigi-button" target="_blank" rel="noreferrer" href="https://landing.4iplatform.com/casos-de-exito">{t.successstories}</a>
            </div>
          </div>
        </section>

        <footer-component _lang={lang}>
        </footer-component>
      </Host>
    );
  }

}
