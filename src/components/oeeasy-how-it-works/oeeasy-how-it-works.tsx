import { Component, Host, h, Prop } from '@stencil/core';

@Component({
  tag: 'oeeasy-how-it-works',
  styleUrl: 'oeeasy-how-it-works.css',
})
export class OeeasyHowItWorks {
  @Prop() howitworks_lang: string;

  private dictionary = {
    en: {
      title1: 'THE PATH',
      title2: 'TO SMART',
      title3: 'MANUFACTURING',
      foursteps: '4 Steps',
      howitworks: 'HOW IT WORKS',
      step1title: 'STEP 1: SETUP',
      step1: 'OEEasy automatically measures production, runtimes and quality tracking at your facilities.',
      step2title: 'STEP 2: MEASURE',
      step2: 'OEEasy automatically measures and summarizes your manufacturing productivity in OEE reports and charts.',
      step3title: 'STEP 3: ANALYZE',
      step3: 'Examine OEE charts and graphs for effective, efficient and data driven decision making.',
      step4title: 'STEP 4: OPTIMIZE',
      step4: 'Use OEEasy as a tool for continuous process improvement and optimize your resources and machinery.',
      whatyousee: '',
      datavisualization: 'DATA VISUALIZATION IN REAL TIME',
      crossplatformtitle: '',
      dataanywhere: 'VISUALIZE YOUR DATA ANYWHERE, ANYTIME',
      casestudy: 'Case of Study',
      crossplatform: 'CROSS PLATFORM',
      cloudserver: 'CLOUD SERVER',
      cloudservertext: 'Acquire and store all your information on the cloud.',
      oeecharts: 'OEE Charts',
      availability: 'Availability',
      timeframe: 'Time Frame',
      performance: 'Performance',
      quality: 'Quality',
      oeereports: 'OEE Reports',
      downloadapp: 'DOWNLOAD OEEASY',
      scan: 'Scan the QR code & download our app.',
      availableonstores: 'Available for IOS & Android',
      aboutoeeasy: 'ABOUT OEEASY',
      nowonstores: 'OEEasy is now available for IOS and Android. Download the App:',
      nowonstores2: 'OEEasy is now available for IOS and Android. Download the App on the store.',
      accessyourdata: 'Access to your data from any computer, tablet or mobile device and store all your information on the cloud.'
      , accessyourdatadiv: <p>Access to your <b>data</b> from any <b>computer, tablet or mobile device</b>.</p>
    },
    es: {
      title1: 'EL CAMINO HACIA',
      title2: 'LA FABRICACIÓN',
      title3: 'INTELIGENTE',
      // step: 'PASO',
      foursteps: '4 PASOS',
      howitworks: '¿CÓMO FUNCIONA OEEASY?',
      step1title: 'PASO 1: CONFIGURE',
      step1: 'Conecte OEEasy a sus máquinas para adquirir datos a través de sensores o soluciones de activos OPC.',
      step2title: 'PASO 2: CALCULE',
      step2: 'Utilice OEEasy para medir la productividad de su planta y reciba informes de métricas de fabricación.',
      step3title: 'PASO 3: ANALICE',
      step3: 'Evalúe gráficos e indicadores OEE para una toma de decisiones eficaz y eficiente.',
      step4title: 'PASO 4: OPTIMICE',
      step4: 'Utilice OEEasy como herramienta para la mejora continua de procesos y optimice su maquinaria industrial.',
      whatyousee: '',
      datavisualization: 'VISUALIZACIÓN DE DATOS EN TIEMPO REAL',
      oeecharts: 'Gráficos OEE',
      availability: 'Disponibilidad',
      timeframe: 'Franja de Tiempo',
      performance: 'Rendimiento',
      quality: 'Calidad',
      oeereports: 'Reportes OEE',
      crossplatformtitle: '',
      dataanywhere: 'ACCEDA A SUS DATOS DESDE CUALQUIER LUGAR 24/7',

      accessyourdata: 'Acceda a sus datos desde cualquier dispositivo y navegador.',
      accessyourdatadiv: <p>Acceda a sus datos desde cualquier dispositivo y navegador.</p>,
      casestudy: 'Caso de Éxito',
      crossplatform: 'MULTIPLATAFORMA',
      cloudserver: 'Servidor en la Nube',
      cloudservertext: 'Procese y almacene sus datos de planta en la nube.',

      downloadapp: 'DESCARGUE NUESTRA APLICACIÓN',
      nowonstores: 'OEEASY se encuentra disponible para IOS y Android. Descargue nuestra aplicación:',
      scan: 'Escanee el código QR y descargue la aplicación.',
      nowonstores2: 'OEEASY se encuentra disponible para IOS y Android. Descargue nuestra aplicación en el store.',
      availableonstores: 'Disponible para Android y IOS.',
      aboutoeeasy: 'ACERCA DE OEEASY'
    },
    pt: {
      title1: 'O CAMINHO PARA',
      title2: 'A MANUFATURA',
      title3: 'INTELIGENTE',
      // step: 'PASO',
      foursteps: '4 ETAPAS',
      howitworks: 'COMO FUNCIONA?',
      step1title: 'ETAPA 1: CONFIGURAÇÃO',
      step1: 'OEEasy mede automaticamente a produção, os tempos de execução e o controle de qualidade em suas instalações.',
      step2title: 'ETAPA 2: MEDIÇÃO',
      step2: 'OEEasy mede e resume automaticamente a produtividade de sua manufatura em relatórios e gráficos de OEE.',
      step3title: 'ETAPA 3: ANALISAR',
      step3: 'Examine as tabelas e os gráficos de OEE para tomar decisões eficazes, eficientes e baseadas em dados.',
      step4title: 'ETAPA 4: OTIMIZAR',
      step4: 'Use OEEasy como uma ferramenta para a melhoria contínua do processo e otimize seus recursos e maquinário.',
      whatyousee: '',
      datavisualization: 'VISUALIZAÇÃO DE DADOS EM TEMPO REAL',
      oeecharts: 'Gráficos de oee',
      availability: 'Disponibilidade',
      timeframe: 'Intervalo de tempo',
      performance: 'Desempenho',
      quality: 'Qualidade',
      oeereports: 'OEE relatório',
      crossplatformtitle: '',
      dataanywhere: 'VEJA SEUS DADOS EM QUALQUER LUGAR, A QUALQUER MOMENTO',

      accessyourdata: 'Acesso aos seus dados de qualquer computador, tablet ou dispositivo móvel.',
      accessyourdatadiv: <p>Acesse a seus dados de qualquer dispositivo e navegador.</p>,
      casestudy: 'Casos de sucesso',
      crossplatform: 'MULTIPLATAFORMA',
      cloudserver: 'Servidor em nuvem',
      cloudservertext: 'Processa e armazena os dados da sua planta na nuvem',

      downloadapp: 'DOWNLOAD OEEASY',
      nowonstores: 'O OEEASY já está disponível para IOS e Android. Faça o download do aplicativo na loja.',
      scan: 'Leia o código QR e baixe nosso aplicativo.',
      nowonstores2: 'O OEEASY já está disponível para IOS e Android. Faça o download do aplicativo na loja.',
      availableonstores: 'Disponível para IOS e Android',
      aboutoeeasy: 'SOBRE OEEASY'
    }
  }

  private altTexts = {
    en: {
      setup: 'setup app',
      measure: 'oee measurement',
      analyze: 'analyze data',
      optimize: 'production optimization',
      crossplatform: 'cross-platform software',
      oeeasyapp: 'oeeasy app',
      datavisualization: 'data visualization software'
    },
    es: {
      setup: 'indicador de produccion',
      measure: 'medir oee',
      analyze: 'analisis de datos',
      optimize: 'optimizar produccion',
      crossplatform: 'software multiplataforma',
      oeeasyapp: 'app oeeasy',
      datavisualization: 'software visualizacion de datos'
    },
    pt: {
      setup: 'indicador de produção',
      measure: 'medir oee',
      analyze: 'analise de dados',
      optimize: 'otimizar a produção',
      crossplatform: 'software multiplataforma',
      oeeasyapp: 'aplicativo oeeasy',
      datavisualization: 'software de visualização de dados'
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
  render() {
    return (
      <Host>
        <section class="how-it-works-banner in-down">
          <h1 class="how-it-works-title">
            {this.dictionary[this.howitworks_lang].title1}
          </h1>
          <h1 class="how-it-works-title">
            {this.dictionary[this.howitworks_lang].title2}
          </h1>
          <h1 class="how-it-works-title">
            {this.dictionary[this.howitworks_lang].title3}
          </h1>
        </section>
        <section class="oeeasy-steps shadow-sm">
          <div class="steps-title steps bottom-step">
            <div class="steps-title-div">
              <h5 class="section-subtitle orange">
                {this.dictionary[this.howitworks_lang].foursteps}
              </h5>
              {/* <h4 class="section-title small">OEEASY:</h4> */}
              <h4 class="section-title small">
                {this.dictionary[this.howitworks_lang].howitworks}
              </h4>

            </div>
          </div>
          <div class="step-one steps top-step">
            <div>
              <img class="step-icon" width="422" height="422" src="/assets/icons/SVG/setup-app-icon.svg" alt={this.altTexts[this.howitworks_lang].setup} />
              <h3>{this.dictionary[this.howitworks_lang].step1title}</h3>
              <p>{this.dictionary[this.howitworks_lang].step1}</p>
            </div>
          </div>
          <div class="step-two steps bottom-step">
            <div>
              <img class="step-icon" width="422" height="422" src="/assets/icons/SVG/oee-measurement-icon.svg" alt={this.altTexts[this.howitworks_lang].measure} />
              <h3>{this.dictionary[this.howitworks_lang].step2title}</h3>
              <p>{this.dictionary[this.howitworks_lang].step2}</p>
            </div>
          </div>
          <div class="step-three steps top-step">
            <div>
              <img class="step-icon" width="422" height="422" src="/assets/icons/SVG/analyze-data-and-oee-reports-icon.svg" alt={this.altTexts[this.howitworks_lang].analyze} />
              <h3>{this.dictionary[this.howitworks_lang].step3title}</h3>
              <p>{this.dictionary[this.howitworks_lang].step3}</p>
            </div>
          </div>
          <div class="step-four steps bottom-step">
            <div>
              <img class="step-icon" width="422" height="422" src="/assets/icons/SVG/plant-production-optimization-icon.svg" alt={this.altTexts[this.howitworks_lang].optimize} />
              <h3>{this.dictionary[this.howitworks_lang].step4title}</h3>
              <p>{this.dictionary[this.howitworks_lang].step4}</p>
            </div>
          </div>
          <div class="middle-item">
            <img class="timeline" width="300" height="26" src="/assets/icons/SVG/timeline.svg" alt="timeline" />
          </div>
        </section>
        <section class="in-real-time shadow-sm">
          <h5 class="section-subtitle rearrange white">
            {this.dictionary[this.howitworks_lang].whatyousee}
          </h5>
          <h4 class="section-title rearrange white">
            {this.dictionary[this.howitworks_lang].datavisualization}
          </h4>

          <picture class="oee-charts-picture">

            <img class="software-displayed-on-computer" src="/assets/gif/data-visualization-software-desktop.gif" alt={this.altTexts[this.howitworks_lang].datavisualization} />
          </picture>
          <div class="oee-charts">
            <h4 class="oee-charts-title">
              {this.dictionary[this.howitworks_lang].oeecharts}
            </h4>

            <div class="mobile-table">
              <div class="mobile-row">
                <div class="mobile-cell text-cell">{this.dictionary[this.howitworks_lang].availability}</div>
                <div class="mobile-cell image-cell">
                  <img width="156" height="150" class="" src="/assets/icons/SVG/VioletTick.svg" alt="tick" />
                </div>
                <div class="mobile-cell mobile-only text-cell">{this.dictionary[this.howitworks_lang].timeframe}</div>
              </div>

              <div class="mobile-row">
                <div class="mobile-cell text-cell">{this.dictionary[this.howitworks_lang].performance}</div>
                <div class="mobile-cell image-cell">
                  <img width="156" height="150" class="" src="/assets/icons/SVG/VioletTick.svg" alt="tick" />
                </div>
                <div class="mobile-cell mobile-only text-cell">{this.dictionary[this.howitworks_lang].oeecharts}</div>
              </div>

              <div class="mobile-row">
                <div class="mobile-cell text-cell">{this.dictionary[this.howitworks_lang].quality}</div>
                <div class="mobile-cell image-cell">
                  <img width="156" height="150" class="" src="/assets/icons/SVG/VioletTick.svg" alt="tick" />
                </div>
                <div class="mobile-cell mobile-only text-cell">{this.dictionary[this.howitworks_lang].oeereports}</div>
              </div>
            </div>
          </div>
        </section>
        <section class="cross-platform shadow-sm">
          <h5 class="section-subtitle orange rearrange top">
            {this.dictionary[this.howitworks_lang].crossplatformtitle}
          </h5>
          <h4 class="section-title rearrange bottom">
            {this.dictionary[this.howitworks_lang].dataanywhere}
          </h4>
          <p class="cross-platform-md">
            {this.dictionary[this.howitworks_lang].accessyourdata}
          </p>
          <picture class="crossplatform-picture top">
            <source
              type="image/png"
              srcSet="/assets/oeeasy-cross-platform-software-mobile.png"
              media="(max-width: 767px)"
            />
            <img class="" src="/assets/oeeasy-cross-platform-software.png" alt={this.altTexts[this.howitworks_lang].crossplatform} />
          </picture>
          <button class="how-it-works-button top bottom">
            <a href={this.links[this.howitworks_lang].successstories} target='_blank'>
              {this.dictionary[this.howitworks_lang].casestudy}
            </a>
          </button>
          <div class="cross-platform-absolute bottom">
            <div>
              <h4>
                {this.dictionary[this.howitworks_lang].crossplatform}
              </h4>
              {this.dictionary[this.howitworks_lang].accessyourdatadiv}
            </div>
            <div class="sm-only cloud-server blue">
              <h4>
                {this.dictionary[this.howitworks_lang].cloudserver}
              </h4>
              <p>
                {this.dictionary[this.howitworks_lang].cloudservertext}
              </p>
            </div>
          </div>

        </section>

        <section class="download-oeeasy">
          <picture class="download-oeeasy-picture">
            <img loading="lazy" width="600" height="900" class="oeeasy-phone" src="/assets/gif/oee-metrics-displayed-on-app.gif" alt={this.altTexts[this.howitworks_lang].oeeasyapp} />
          </picture>
          <div class="download-app-text-container">
            <h5 class="section-subtitle orange">IOS & Android</h5>
            <h4 class="section-title">{this.dictionary[this.howitworks_lang].downloadapp}</h4>
            <p class="now-on-stores">
              {this.dictionary[this.howitworks_lang].nowonstores}
            </p>
            <div class="download-columns" style={{ display: 'flex' }}>
              <div class="download-column-one">
                <img class="download-oeeasy-qrcode" width="300" height="300" src="/assets/download-oeeasy-qrcode.png" alt="download oeeasy" />
                <p class="download-oeeasy-text">
                  {this.dictionary[this.howitworks_lang].scan}
                </p>
              </div>
              <div class="download-column-two">
                <div class="oeeasy-app-store-icon-container" style={{}}>
                  <img class="oeeasy-app-store-icon" loading="lazy" src="/assets/Logos/oeeasy-logo-color.png" alt="oeeasy" />
                  <div class="now-on-stores-2">
                    {this.dictionary[this.howitworks_lang].nowonstores2}
                  </div>
                </div>
                <div class="store-buttons-container">
                  <a href="https://apps.apple.com/tr/app/oeeasy/id1499544058" target="_blank" rel="noreferrer">
                    <img width="600" height="207" class="download-button" loading="lazy" src="/assets/appstorebutton.png" alt="download on appstore" />
                  </a>
                  <a href="https://play.google.com/store/apps/details?id=com.oeeasyApp" target="_blank" rel="noreferrer">
                    <img width="600" height="168" class="download-button" loading="lazy" src="/assets/playstorebutton.png" alt="download on playstore" />
                  </a>
                </div>
                <p class="download-oeeasy-text">
                  {this.dictionary[this.howitworks_lang].availableonstores}
                </p>
              </div>
            </div>
            <button class="about-oeeasy-button">
              <stencil-route-link url={this.howitworks_lang === 'en' ? '/oeeasy/case-study#oee-calculator ' : `/${this.howitworks_lang}/oeeasy/case-study#oee-calculator`}>{this.dictionary[this.howitworks_lang].aboutoeeasy}</stencil-route-link >
            </button>
          </div>
        </section>
        <oeeasy-footer _lang={this.howitworks_lang}></oeeasy-footer>
      </Host>
    );
  }

}
