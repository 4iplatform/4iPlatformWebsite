import { Component, Host, h, Prop, Element } from '@stencil/core';

@Component({
  tag: 'oeeasy-home',
  styleUrl: 'oeeasy-home.css',
  //shadow: true,
})
export class OeeasyHome {
  @Prop() oeeasy_lang: string;
  @Element() element: HTMLElement;
  private dictionary = {
    en: {
      title1: 'ACHIEVE MORE',
      title2: 'IN LESS TIME!',
      subtitle: 'Did you know that you can calculate OEE (Overall Equipment Effectiveness) automatically? Discover the solution that all manufacturers should implement.',
      whatisoee: 'What is OEE?',
      whatisoeeasy: 'What is OEEasy?',
      machinecontrol: 'MACHINE CONTROL AT ANOTHER LEVEL',
      oeedescription: 'The Overall Equipment Effectiveness (OEE) is a key performance indicator that measures the efficiency of industrial machinery and equipment. Implementing OEE measurement in your manufacturing process can help you enhance the performance of your machines, reduce their downtime and improve the quality of your production.',
      keyperformance: 'Key Performance Indicators',
      decisionmaking: 'DATA DRIVEN DECISION MAKING',
      oeeanalysis: 'The Overall Equipment Efficiency helps you to analyze when your machines are fully productive.',
      oeeimportance: 'The Importance of the OEE',
      oeeessential: 'WHY IS IT ESSENTIAL TO MEASURE THE OEE ON YOUR MACHINES?',
      oeeessential2: 'WHY MEASURE THE OEE ON YOUR MACHINES?',
      abouttheapp: '',
      whatisoeeasy2: 'WHAT IS',
      oeereports: 'GAIN OEE REPORTS',
      reportsandcharts: 'OEE REPORTS AND CHARTS',
      reportsandchartstext: 'OEEasy translates your data into charts and reports to help you visualize your productivity and performance.',
      onlinemonitoring: 'ONLINE MONITORING',
      onlinemonitoringtext: 'OEEasy allows you to easily monitor your manufacturing process at your facilities. Anywhere, anytime.',
      crossplatform: 'CROSS PLATFORM',
      crossplatformtext: 'Get your OEE reports, charts and graphs on all your devices: smartphone, tablet, desktop.',
      oeeasybenefits: 'THE BENEFITS OF OEEASY',
      scheduleademo: 'SCHEDULE A DEMO',
      learnhowitworks: 'LEARN HOW IT WORKS'

      , whatisoeeasytext: <p class="oeeasy-description">OEEasy is a web-based solution that automatically calculates the OEE of your production lines and generates reports to analyze the efficiency and effectiveness of your production. The solution helps you evaluate OEE indicators in order to maximize your plant productivity.</p>
    },

    es: {
      title1: 'MÁS PRODUCCIÓN',
      title2: 'EN MENOS TIEMPO',
      subtitle: '¿Sabía qué puede calcular el OEE (Overall Equipment Effectiveness) de manera automática? Descubra la solución que todos los fabricantes deberían implementar.',
      whatisoee: '¿Qué es el OEE?',
      whatisoeeasy: '¿Qué es OEEasy?',
      machinecontrol: 'LLEVE EL CONTROL DE SUS MÁQUINAS A OTRO NIVEL  ',
      oeedescription: 'El OEE (Overall Equipment Effectiveness) es un indicador que mide la eficiencia de la maquinaria industrial. La medición del OEE es una herramienta crucial dentro de la industria manufacturera que se emplea para maximizar el rendimiento, la disponibilidad y la calidad de los procesos productivos.',
      keyperformance: 'Indicadores claves de desempeño',
      decisionmaking: 'DECISIONES BASADAS EN DATOS',
      oeeanalysis: 'El OEE le permitirá a analizar la eficiencia de sus máquinas con el objetivo de aumentar la productividad.',
      oeeimportance: 'El papel de OEEasy',
      oeeessential: '¿POR QUÉ ES IMPORTANTE MEDIR EL OEE DE SUS MÁQUINAS?',
      oeeessential2: '¿POR QUÉ ES IMPORTANTE MEDIR EL OEE DE SUS MÁQUINAS?',
      abouttheapp: '',
      whatisoeeasy2: '¿QUÉ ES',
      scheduleademo: 'SOLICITAR DEMO',

      oeeasybenefits: 'BENEFICIOS DE OEEASY',

      oeereports: 'REPORTES OEE',
      reportsandcharts: 'REPORTES OEE',
      reportsandchartstext: 'OEEasy traduce sus datos en diagramas y gráficos para asegurar una mejor visualización de la información.',
      onlinemonitoring: 'MONITOREO REMOTO',
      onlinemonitoringtext: 'OEEasy le permite monitorear sus máquinas en cualquier momento y ubicación.',
      crossplatform: 'MULTI-PLATAFORMA',
      crossplatformtext: 'Acceda a los reportes OEE desde cualquier dispositivo (smartphone, tablet, computadora).',
      learnhowitworks: '¿Cómo funciona OEEasy?'

      , benchmarking: "Ayuda a evaluar la eficiencia de su proceso productivo."
      , managementandmonitoring: "Facilita el mantenimiento y el monitoreo de sus equipos."
      , improveroi: "Puede aumentar el retorno de la inversión (ROI)."
      , improveprocess: "Mejora la eficiencia operativa."
      , improvesafety: "Aumenta la seguridad de procesos."

      , whatisoeeasytext: <p class="oeeasy-description"><b>OEEasy</b> es una solución web que calcula <b>automáticamente el OEE de sus líneas productivas</b> y genera reportes para analizar la eficiencia y efectividad de su producción. La solución le ayuda a evaluar los indicadores OEE con el objetivo de maximizar su productividad en planta.</p>
    },
    pt: {
      title1: 'CONSEGUIR MAIS',
      title2: 'EM MENOS TEMPO!',
      subtitle: 'Você sabia que pode calcular o OEE (Overall Equipment Effectiveness) automaticamente? Descubra a solução que todos os fabricantes deveriam implementar.',
      whatisoee: 'O que é OEE?',
      whatisoeeasy: 'O que é OEEasy?',
      machinecontrol: 'CONTROLE DE MÁQUINAS EM OUTRO NÍVEL',
      oeedescription: 'O Overall Equipment Effectiveness (OEE) é um indicador chave de desempenho que mede a eficiência de máquinas e equipamentos industriais. A implementação da medição de OEE em seu processo de fabricação pode ajudá-lo a aprimorar o desempenho de suas máquinas, reduzir o tempo de inatividade e melhorar a qualidade de sua produção.',
      keyperformance: 'Indicadores chave de desempenho',
      decisionmaking: 'TOMADA DE DECISÕES COM BASE EM DADOS',
      oeeanalysis: 'O OEE irá permitirá analisar a eficiência das suas máquinas com o objetivo de aumentar a produtividade.',
      oeeimportance: 'A importância do OEE',
      oeeessential: 'POR QUE MEDIR O OEE EM SUAS MÁQUINAS?',
      oeeessential2: 'POR QUE MEDIR O OEE EM SUAS MÁQUINAS?',
      abouttheapp: '',
      whatisoeeasy2: 'O QUE É ',
      scheduleademo: 'AGENDE UMA DEMONSTRAÇÃO',


      oeeasybenefits: 'Benefícios do OEEasy',

      oeereports: 'RELATÓRIOS E GRÁFICOS DO OEE',
      reportsandcharts: 'RELATÓRIOS E GRÁFICOS DO OEE',
      reportsandchartstext: 'OEEasy traduz seus dados em gráficos e relatórios para ajudá-lo a visualizar sua produtividade e desempenho.',
      onlinemonitoring: 'MONITORAMENTO ON-LINE',
      onlinemonitoringtext: 'OEEasy permite que você monitore facilmente seu processo de fabricação em suas instalações. Em qualquer lugar, a qualquer hora.',
      crossplatform: 'PLATAFORMA CRUZADA',
      crossplatformtext: 'Obtenha seus relatórios, tabelas e gráficos de OEE em todos os seus dispositivos: smartphone, tablet e computador.',
      learnhowitworks: 'SAIBA COMO FUNCIONA'

      , benchmarking: "É uma ótima métrica para avaliar o progresso na melhoria da produtividade da manufatura."
      , managementandmonitoring: "Gerenciamento e monitoramento de equipamentos."
      , improveroi: "Melhorar o retorno sobre o investimento (ROI)."
      , improveprocess: "Melhoria do processo."
      , improvesafety: "Melhoria operacional e de segurança."

      , whatisoeeasytext: <p class="oeeasy-description"><b>OEEasy</b> é uma solução baseada na web que calcula <b>automaticamente o OEE de suas linhas de produção</b> e gera relatórios para analisar a eficiência e a eficácia de sua produção. A solução o ajuda a avaliar os indicadores de OEE para maximizar a produtividade de sua fábrica.</p>
    }
  }

  private altTexts = {
    en: {
      phonegif: 'oee metrics',
      computergif: 'data visualization software',
      whatisoee: 'What is oee?',
      formulachart: 'oee formula',
      oeemanufacturing: 'oee manufacturing',
      oeeasylogo: 'oeeasy',
      oeereports: 'oee report',
      onlinemonitoring: 'online monitoring',
      crossplatform: 'cross platform app'
    },
    es: {
      phonegif: 'metrica oee',
      computergif: 'software visualizacion de datos',
      whatisoee: 'oee significado',
      formulachart: 'formula de oee',
      oeemanufacturing: 'oee en manufactura',
      oeeasylogo: 'oeeasy',
      oeereports: 'reporte oee',
      onlinemonitoring: 'monitoreo online',
      crossplatform: 'visualizacion de datos'
    },
    pt: {
      phonegif: 'oee métrica',
      computergif: 'software de visualização de dados',
      whatisoee: 'significado oee',
      formulachart: 'oee fórmula',
      oeemanufacturing: 'OEE na fabricação',
      oeeasylogo: 'oeeasy',
      oeereports: 'oee relatório',
      onlinemonitoring: 'monitoramento on-line',
      crossplatform: 'Visualização de dados'
    }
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
    modal.modallang = this.oeeasy_lang;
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
    modal.language = this.oeeasy_lang;
    document.body.append(modal);
  }

  render() {
    return (
      <Host>
        <div class="scrollcontainer">
          <div class="oeeasy-banner in-down">
            <picture class="oeeasy-banner-picture">
              <source type="image/webp" srcSet="/assets/oeeasy-cross-platform-software-sm.webp" media="(max-width: 767px)" />
              <source
                type="image/png"
                srcSet="/assets/oeeasy-cross-platform-software-sm.png"
                media="(max-width: 767px)"
              />
              <img class="oeeasy-landing-image" src="/assets/gif/oee-metrics-displayed-on-app.gif" alt={this.altTexts[this.oeeasy_lang].phonegif} />
            </picture>
            <div class="oeeasy-landing-text" >
              <div class="oeeasy-landing-title">
                <h1 class="oeeasy">{this.dictionary[this.oeeasy_lang].title1}</h1>
                <h1 class="oeeasy">{this.dictionary[this.oeeasy_lang].title2}</h1>
              </div>
              <p class="oeeasy-subtitle">
                {this.dictionary[this.oeeasy_lang].subtitle}
              </p>

              <button onClick={() => this.scrollToAnchor('what-is-oee')} class="oeeasy-landing-button oeeasy-button bluebg">{this.dictionary[this.oeeasy_lang].whatisoee}</button>

              <button onClick={() => this.scrollToAnchor('about-oeeasy')} class="oeeasy-landing-button oeeasy-button bluebg">{this.dictionary[this.oeeasy_lang].whatisoeeasy}</button>
            </div>
          </div>
          <div id="what-is-oee" class="what-is-oee oeeasy-section shadow-sm">
            <div class="what-is-oee-div-img">
              <picture>
                <source type="image/webp" srcSet="/assets/what-is-oee-definition-3.webp" media="(max-width: 480px)" />
                <source type="image/png" srcSet="/assets/what-is-oee-definition-3.png" media="(max-width: 480px)" />
                <source type="image/webp" srcSet="/assets/what-is-oee-definition-2.webp" media="(max-width: 767px)" />
                <source type="image/png" srcSet="/assets/what-is-oee-definition-2.png" media="(max-width: 767px)" />
                <source type="image/webp" srcSet="/assets/what-is-oee-definition.webp" />
                <source type="image/png" srcSet="/assets/what-is-oee-definition.png" />
                <img loading="lazy" class="what-is-oee-definition" src="/assets/what-is-oee-definition.png" alt={this.altTexts[this.oeeasy_lang].whatisoee} />
              </picture>
            </div>
            <div class="section-text">
              <h5 class="oee-subtitle">{this.dictionary[this.oeeasy_lang].whatisoee}</h5>
              <h4 class="oee-title orange">{this.dictionary[this.oeeasy_lang].machinecontrol}</h4>
              <p class="oee-description">{this.dictionary[this.oeeasy_lang].oeedescription}</p>
            </div>
          </div>
          <section class="oeeasy-section indicators-section shadow-sm">
            <div class="indicators">
              <div class="indicators-title" style={{ gridColumn: '1/11', textAlign: 'center' }}>
                <h5 class="section-subtitle">{this.dictionary[this.oeeasy_lang].keyperformance}</h5>
                <h4 class="section-title">{this.dictionary[this.oeeasy_lang].decisionmaking}</h4>
              </div>
              <div class='indicators-img'>
                {this.oeeasy_lang == "en" ?
                  <picture>
                    <source type="image/webp" srcSet="/assets/oee-formula-chart-mobile.webp" media="(max-width: 480px)" />
                    <source type="image/png" srcSet="/assets/oee-formula-chart-mobile.png" media="(max-width: 480px)" />
                    <source type="image/webp" srcSet="/assets/oee-formula-chart.webp" />
                    <source type="image/png" srcSet="/assets/oee-formula-chart.png" />
                    <img width="1024" height="711" loading="lazy" src="/assets/oee-formula-chart.png" alt={this.altTexts[this.oeeasy_lang].formulachart} />
                  </picture>
                  : <picture>
                    <source type="image/webp" srcSet={`/assets/oee-formula-chart-${this.oeeasy_lang.toUpperCase()}-mobile.webp`} media="(max-width: 480px)" />
                    <source type="image/png" srcSet={`/assets/oee-formula-chart-${this.oeeasy_lang.toUpperCase()}-mobile.png"  media="(max-width: 480px)`} />
                    <source type="image/webp" srcSet={`/assets/oee-formula-chart-${this.oeeasy_lang.toUpperCase()}.webp`} />
                    <source type="image/png" srcSet={`/assets/oee-formula-chart-${this.oeeasy_lang.toUpperCase()}.png`} />
                    <img width="1024" height="711" loading="lazy" src={`/assets/oee-formula-chart-${this.oeeasy_lang.toUpperCase()}.png`} alt={this.altTexts[this.oeeasy_lang].formulachart} />
                  </picture>

                }
              </div>
              <p class="indicators-text">
                {this.dictionary[this.oeeasy_lang].oeeanalysis}
              </p>
            </div>
          </section>
          <section class="oeeasy-section oee-importance">
            <div style={{ gridArea: 'img' }}>
              <picture class="oee-importance-picture">
                <source type="image/webp" srcSet="/assets/oee-manufacturing-engineers-with-tablet-3.webp" media="(max-width: 480px)" />
                <source type="image/png" srcSet="/assets/oee-manufacturing-engineers-with-tablet-3.png" media="(max-width: 480px)" />
                <source type="image/webp" srcSet="/assets/oee-manufacturing-engineers-with-tablet-2.webp" media="(max-width: 767px)" />
                <source type="image/png" srcSet="/assets/oee-manufacturing-engineers-with-tablet-2.png" media="(max-width: 767px)" />
                <source type="image/webp" srcSet="/assets/oee-manufacturing-engineers-with-tablet.webp" />
                <source type="image/png" srcSet="/assets/oee-manufacturing-engineers-with-tablet.png" />
                <img loading="lazy" class="oee-manufacturing-engineers-with-tablet" src="/assets/oee-manufacturing-engineers-with-tablet.png" alt={this.altTexts[this.oeeasy_lang].oeemanufacturing} />
              </picture>
            </div>
            {this.oeeasy_lang == 'en' ?
              <div class="section-text">

                <h5 class="oee-subtitle orange">{this.dictionary[this.oeeasy_lang].oeeimportance}</h5>
                <h4 class="oee-title blue largeonly">{this.dictionary[this.oeeasy_lang].oeeessential}</h4>
                <h4 class="oee-title blue small">{this.dictionary[this.oeeasy_lang].oeeessential2}</h4>

                <div class="oee-importance-list">
                  <div>
                    <img src="/assets/icons/SVG/Icono-TickFondoNaranja.svg" alt="tick" width="156" height="156" />
                  </div>
                  <p>It is a great metric for benchmarking progress in improving manufacturing productivity.</p>
                </div>
                <div class="oee-importance-list">
                  <img src="/assets/icons/SVG/Icono-TickFondoNaranja.svg" alt="tick" width="156" height="156" />
                  <p>Equipment management and monitoring.</p>
                </div>
                <div class="oee-importance-list">
                  <img src="/assets/icons/SVG/Icono-TickFondoNaranja.svg" alt="tick" width="156" height="156" />
                  <p>Improve return on investment (ROI).</p>
                </div>
                <div class="oee-importance-list">
                  <img src="/assets/icons/SVG/Icono-TickFondoNaranja.svg" alt="tick" width="156" height="156" />
                  <p>Process improvement.</p>
                </div>
                <div class="oee-importance-list">
                  <img src="/assets/icons/SVG/Icono-TickFondoNaranja.svg" alt="tick" width="156" height="156" />
                  <p>Safety & Operational improvement.</p>
                </div>
              </div>
              :
              <div class="section-text">

                <h5 class="oee-subtitle orange">{this.dictionary[this.oeeasy_lang].oeeimportance}</h5>
                <h4 class="oee-title blue largeonly">{this.dictionary[this.oeeasy_lang].oeeessential}</h4>
                <h4 class="oee-title blue small">{this.dictionary[this.oeeasy_lang].oeeessential2}</h4>

                <div class="oee-importance-list">
                  <div>
                    <img src="/assets/icons/SVG/Icono-TickFondoNaranja.svg" alt="tick" width="156" height="156" />
                  </div>
                  <p>{this.dictionary[this.oeeasy_lang].benchmarking}</p>
                </div>
                <div class="oee-importance-list">
                  <img src="/assets/icons/SVG/Icono-TickFondoNaranja.svg" alt="tick" width="156" height="156" />
                  <p>{this.dictionary[this.oeeasy_lang].managementandmonitoring} </p>
                </div>
                <div class="oee-importance-list">
                  <img src="/assets/icons/SVG/Icono-TickFondoNaranja.svg" alt="tick" width="156" height="156" />
                  <p>{this.dictionary[this.oeeasy_lang].improveroi}</p>
                </div>
                <div class="oee-importance-list">
                  <img src="/assets/icons/SVG/Icono-TickFondoNaranja.svg" alt="tick" width="156" height="156" />
                  <p>{this.dictionary[this.oeeasy_lang].improveprocess}</p>
                </div>
                <div class="oee-importance-list">
                  <img src="/assets/icons/SVG/Icono-TickFondoNaranja.svg" alt="tick" width="156" height="156" />
                  <p>{this.dictionary[this.oeeasy_lang].improvesafety}</p>
                </div>
              </div>

            }
          </section>
          <section id="about-oeeasy" class="oeeasy-section what-is-oeeasy">
            <div class="section-text about-the-app">
              <h5 class="oee-subtitle">{this.dictionary[this.oeeasy_lang].abouttheapp}
              </h5>
              <h4 class="oee-title orange always-orange">
                {this.dictionary[this.oeeasy_lang].whatisoeeasy2} <img class="oeeasy-orange-logo" width="220" height="58" style={{ verticalAlign: 'bottom' }} src="/assets/Logos/oeeasy-logo-orange.png" alt={this.altTexts[this.oeeasy_lang].oeeasylogo} /> ?
              </h4>
              {this.dictionary[this.oeeasy_lang].whatisoeeasytext}

              {
                this.oeeasy_lang == 'en' ?
                  <div onClick={() => this.openForm()} class="oeeasy-button orangebg section-button">
                    {this.dictionary[this.oeeasy_lang].scheduleademo}
                  </div>
                  :
                  <div class="oeeasy-button orangebg section-button">
                    <a target='_blank' href='https://meetings.hubspot.com/julian-emanuel/julian-emanueldemo-4i-oeeasy?uuid=d590351f-43a8-440b-8f3f-60268f318d9d'>
                      {this.dictionary[this.oeeasy_lang].scheduleademo}
                    </a>
                  </div>
              }

            </div>
            <div class="computer-container" style={{ gridArea: 'img' }}>
              <picture class="what-is-oeeasy-picture">
                <source type="image/webp" srcSet="/assets/oeeasy-oee-software-displayed-on-computer-mobile.webp" media="(max-width: 767px)" />
                <source type="image/png" srcSet="/assets/oeeasy-oee-software-displayed-on-computer-mobile.png" media="(max-width: 767px)" />
                <source type="image/webp" srcSet="/assets/oeeasy-oee-software-displayed-on-computer.webp" />
                <source type="image/png" srcSet="/assets/oeeasy-oee-software-displayed-on-computer.png" />
                <img width="1024" height="773" loading="lazy" class="full-height-img" src="/assets/oeeasy-oee-software-displayed-on-computer.png" alt="oee" />
              </picture>
            </div>
          </section>
          <section id="benefits" class="oeeasy-section benefits-section">
            <h4 class="section-title">{this.dictionary[this.oeeasy_lang].oeeasybenefits}</h4>

            <div class="oeeasy-card-container">

              <div class="oeeasy-card">
                <div class="card-front">
                  <img class="oee-card-image" width="134" height="134" loading="lazy" src="/assets/icons/SVG/gain-oee-reports-icon.svg" alt={this.altTexts[this.oeeasy_lang].oeereports} />
                  <div class="card-front-title">
                    {this.dictionary[this.oeeasy_lang].oeereports}
                  </div>
                </div>
                <div class="card-back">
                  <div class="card-back-title">
                    {this.dictionary[this.oeeasy_lang].reportsandcharts}
                  </div>
                  <p class="card-back-text">
                    {this.dictionary[this.oeeasy_lang].reportsandchartstext}
                  </p>
                </div>
              </div>


              <div class="oeeasy-card">
                <div class="card-front">
                  <img class="oee-card-image" width="134" height="134" loading="lazy" src="/assets/icons/SVG/online-monitoring-icon.svg" alt={this.altTexts[this.oeeasy_lang].onlinemonitoring} />
                  <div class="card-front-title">
                    {this.dictionary[this.oeeasy_lang].onlinemonitoring}
                  </div>
                </div>
                <div class="card-back">
                  <div class="card-back-title">
                    {this.dictionary[this.oeeasy_lang].onlinemonitoring}
                  </div>
                  <p class="card-back-text">
                    {this.dictionary[this.oeeasy_lang].onlinemonitoringtext}
                  </p>
                </div>
              </div>

              <div class="oeeasy-card">
                <div class="card-front">
                  <img class="oee-card-image" width="134" height="134" loading="lazy" src="/assets/icons/SVG/cross-platform-app-con.svg" alt={this.altTexts[this.oeeasy_lang].crossplatform} />
                  <div class="card-front-title">
                    {this.dictionary[this.oeeasy_lang].crossplatform}
                  </div>
                </div>
                <div class="card-back">
                  <div class="card-back-title">
                    {this.dictionary[this.oeeasy_lang].crossplatform}
                  </div>
                  <p class="card-back-text">
                    {this.dictionary[this.oeeasy_lang].crossplatformtext}
                  </p>
                </div>
              </div>
            </div>
            <button class="oeeasy-button bluebg  section-button">
              <stencil-route-link url={this.oeeasy_lang === 'en' ? '/oeeasy/how-it-works' : `/${this.oeeasy_lang}/oeeasy/how-it-works`}>{this.dictionary[this.oeeasy_lang].learnhowitworks}</stencil-route-link >
            </button>
          </section>
          <oeeasy-footer _lang={this.oeeasy_lang}></oeeasy-footer>
        </div>

      </Host>
    );
  }

}
