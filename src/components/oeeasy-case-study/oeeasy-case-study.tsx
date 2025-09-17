import { Component, Host, h, Prop, Element } from '@stencil/core';

@Component({
  tag: 'oeeasy-case-study',
  styleUrl: 'oeeasy-case-study.css',
  // shadow: true,
})
export class OeeasyCaseStudy {

  @Prop() casestudy_lang: string;
  @Element() element: HTMLElement;

  private dictionary = {
    en: {
      title1: 'OEEASY',
      title2: 'CASE STUDY',
      subtitle1: 'We implemented OEEasy on a bottle filling line to calculate the total ',
      subtitle2: 'production effectiveness for a year. We invite you to see the results of the reports.',

      casestudy: 'OEEasy: Case Study ',
      bottlefillingline: 'BOTTLE FILLING LINE',
      setup: 'OEEASY SETUP',
      setuptext: 'OEEasy was setup in a bottle filling line to measure the OEE (Overall Equipment Effectiveness).',
      datacaptured: 'DATA CAPTURED',
      datacapturedtext: 'With only two signals (run signal and filler output count) OEEasy was able to start measuring and reporting performance.',
      timeframe: 'TIME FRAME',
      timeframetext: 'OEEasy was installed in less than 2 days and measured continuously for one year.',

      reportsandcharts: '',
      impactonproduction: 'THE IMPACT ON THE PRODUCTION PROCESS',
      results: 'THE RESULTS',
      hourssaved: 'Hours saved',
      resultstext: 'Within the first 12 months, the production line increased it’s run time in 800 hours. This improvement is equivalent to a complete month’s production.',
      oeecalculator: 'OEE CALCULATOR',
      learnhowmuch: 'LEARN HOW MUCH YOU WOULD SAVE',
      seetheresults: 'SEE THE RESULTS',
      averagepercentage: 'Average (%)',
      averagepayment: 'Average ($)',
      initialoee: 'INITIAL OEE',
      workingdays: 'NUMBER OF WORKING DAYS',
      workingdays2: 'In a year',
      workinghours: 'NUMBER OF WORKING HOURS',
      workinghours2: 'In a day',
      totalproduction: 'VOLUME OF TOTAL PRODUCTION',
      totalproduction2: 'In a year (kg)',
      totalemployees: 'NUMBER OF EMPLOYEES',
      totalemployees2: 'Total employees',
      hourlywage: 'HOURLY WAGE',
      expectedoee: 'EXPECTED OEE IN 6 MONTHS',
      potentialsavings: 'POTENTIAL SAVINGS',
      costreduction: 'REDUCTION IN PRODUCTION COSTS',
      yearmoney: 'In one year ($)',
      productionincrease: 'INCREASE IN TOTAL PRODUCTION',
      yearkg: 'In one year (kg)',
      contactourexperts: 'Contact Our Experts',
      improvewithoeeasy: 'USE OEEASY TO IMPROVE YOUR OPERATIONS AND START MAKING DATA DRIVEN DECISIONS',
      scheduleademo: 'SCHEDULE A DEMO',
      bottlefillinglineexperience: 'OEEASY was implemented in a bottle filling line for one year. We invite you to see the extraordinary results.'
      ,oeeincrease : "After 12 months, the bottle filing line increased the OEE from 37 to 67%, without any machine nor operational modification."
      ,lossreduction : "After 12 months, productions losses were reduced from 174 to 79 hours."
    },
    es: {
      title1: 'CASO DE ÉXITO',
      title2: 'DE OEEASY',
      subtitle1: 'Implementamos OEEasy en una línea de llenado de botellas para que calcule la efectividad',
      subtitle2: 'total de la producción por un año. Le invitamos a conocer los resultados de los reportes.',
      casestudy: 'OEEasy: Caso de Éxito',
      bottlefillingline: 'LÍNEA DE LLENADO DE BOTELLAS',
      bottlefillinglineexperience: 'Implementamos OEEasy en una línea de llenado de botellas para que calcule la efectividad total de la producción por un año. Lo invitamos a conocer los resultados de los reportes.',
      setup: 'CONFIGURACIÓN OEEASY',
      setuptext: 'OEEasy fue instalado en la línea de producción para capturar la efectividad total de producción.',
      datacaptured: 'DATOS CAPTURADOS',
      datacapturedtext: 'Mediante únicamente dos señales (señal de marcha y conteo a la salida de la llenadora), OEEasy comenzó a medir y a generar informes de rendimiento.',
      timeframe: 'PERIODO DE TIEMPO',
      timeframetext: 'En menos de dos días, se logró instalar y configurar OEEasy. Esto permitió registrar y procesar los datos durante un año entero.',
      seetheresults: 'VEA LOS RESULTADOS',
      reportsandcharts: '',
      impactonproduction: 'EL IMPACTO DE OEEASY EN EL PROCESO PRODUCTIVO',


      results: 'LOS RESULTADOS',
      hourssaved: 'Horas',
      resultstext: 'Al implementar OEEasy en un año, la línea ganó 800 hs de producción a velocidad nominal, lo cual equivale a un mes de producción ganada.',
      contactourexperts: 'Contacte a nuestros expertos',
      improvewithoeeasy: 'IMPLEMENTE OEEASY PARA AUMENTAR EL RENDIMIENTO DE SUS OPERACIONES.',
      scheduleademo: 'SOLICITAR DEMO',
      oeecalculator: 'Calculadora OEE',

      learnhowmuch: 'DESCUBRA CUÁNTO AHORRARÍA',
      initialoee: 'OEE ACTUAL',
      averagepercentage: 'Porcentaje Total',
      workingdays: 'DÍAS LABORALES EN EL AÑO',//'NÚMERO DE DÍAS LABORALES',
      workingdays2: 'En un año',
      workinghours: 'HORAS LABORABLES EN EL DÍA',
      workinghours2: 'N° de horas',
      totalproduction: 'VOLUMEN DE FABRICACIÓN EN EL AÑO',
      totalproduction2: 'N° de KG',
      totalemployees: 'NÚMERO DE EMPLEADOS',
      totalemployees2: 'N° de empleados',
      hourlywage: 'VALOR HORA EMPLEADO PROMEDIO',
      averagepayment: 'N° expresado en $',
      expectedoee: 'OEE ESPERADO',
      potentialsavings: 'Potencial Ahorro',
      costreduction: 'Reducción de costo de producción',
      yearmoney: 'En un año ($)',
      productionincrease: 'Incremento de volumen de fabricación',
      yearkg: 'En un año (KG)'
      ,oeeincrease : "El OEE aumentó desde el primer mes de implementación hasta el último de 37% a 67%."
      ,lossreduction : "Luego de 12 meses, las horas productivas perdidas a velocidad nominal se redujeron de 174 a 79."
    },
    pt: {
      title1: 'ESTUDO DE CASO',
      title2: 'DO OEEASY',
      subtitle1: 'OEEasy foi implementado em uma linha de enchimento de garrafas durante um ano.',
      subtitle2: 'Convidamos você a ver os resultados extraordinários.',
      casestudy: 'OEEasy: Caso de estudo',
      bottlefillingline: 'LINHA DE ENCHIMENTO DE GARRAFAS',
      bottlefillinglineexperience: 'OEEasy foi implementado em uma linha de enchimento de garrafas durante um ano. Convidamos você a ver os resultados extraordinários.',
      setup: 'CONFIGURAÇÃO DO OEEASY',
      setuptext: 'OEEasy foi instalado na linha de produção para capturar a eficácia total da produção.',
      datacaptured: 'DADOS CAPTURADOS',
      datacapturedtext: 'Com apenas dois sinais (status de funcionamento da máquina e contador de saída na saída do enchedor), o aplicativo pode começar a medir e fornecer relatórios de desempenho.',
      timeframe: 'PERIODO DE TEMPO',
      timeframetext: 'OEEasy foi instalado em menos de dois dias e medido continuamente por um ano.',
      seetheresults: 'VEJA OS RESULTADOS',
      reportsandcharts: '',
      impactonproduction: 'O IMPACTO NO PROCESSO DE PRODUÇÃO',


      results: 'OS RESULTADOS',
      hourssaved: 'horas',
      resultstext: 'Nos primeiros 12 meses, a linha de produção aumentou seu tempo de operação em 800 horas. Essa melhoria é equivalente a um mês inteiro de produção.',
      contactourexperts: 'Entre em contato com nossos especialistas',
      improvewithoeeasy: 'USE OEEASY PARA MELHORAR SUAS OPERAÇÕES E COMEÇAR A TOMAR DECISÕES BASEADAS EM DADOS',
      scheduleademo: 'AGENDE UMA DEMONSTRAÇÃO',
      oeecalculator: 'Calculadora de OEE',

      learnhowmuch: 'SAIBA QUANTO VOCÊ ECONOMIZARIA',
      initialoee: 'OEE INICIAL',
      averagepercentage: 'Média (%)',
      workingdays: 'NÚMERO DE DIAS ÚTEIS',
      workingdays2: 'em um ano',
      workinghours: 'NÚMERO DE HORAS DE TRABALHO',
      workinghours2: 'Em um dia',
      totalproduction: 'VOLUME DE PRODUÇÃO TOTAL',
      totalproduction2: 'Em um ano (kg)',
      totalemployees: 'NÚMERO DE FUNCIONÁRIOS',
      totalemployees2: 'Total de funcionários',
      hourlywage: 'SALÁRIO POR HORA',
      averagepayment: 'Média ($)',
      expectedoee: 'OEE ESPERADO EM 6 MESES',
      potentialsavings: 'ECONOMIA POTENCIAL',
      costreduction: 'Redução nos custos de produção',
      yearmoney: 'Em um ano ($)',
      productionincrease: 'Aumento na produção total',
      yearkg: 'Em um ano (kg)'
      ,oeeincrease : "O OEE aumentou do primeiro ao último mês de implementação de 37% para 67%."
      ,lossreduction : "Após 12 meses, as perdas de produção foram reduzidas de 174 para 79 horas."
    }
  }

  private altTexts = {
    en: {
      oeecalculation: 'oee calculation',
      lossandgain: 'loss and gain',
      setup: 'setup oeeasy',
      datacaptured: 'data capture',
      timeframe: 'time frame',
      crossplatform: 'cross-platform software'
    },
    es: {
      oeecalculation: 'medicion oee',
      lossandgain: 'perdida y ganancia',
      setup: 'oeeasy setup',
      datacaptured: 'capturacion de datos',
      timeframe: 'takt time',
      crossplatform: 'software multiplataforma'
    },
    pt: {
      oeecalculation: 'medição oee',
      lossandgain: 'perda e ganho',
      setup: 'configuração fácil',
      datacaptured: 'captura de dados',
      timeframe: 'tempo takt',
      crossplatform: 'software multiplataforma'
    }
  }

  private defaults = {
    initialoee: 40,
    workingdays: 250,
    workinghours: 8,
    totalproduction: 100000,
    employees: 25,
    wage: 8,
    expectedoee: 90,
    // potentialsavings: null
  }
  private values = {
    initialoee: { min: 0, max: 100 },
    workingdays: { min: 10, max: 365 },
    workinghours: { min: 4, max: 24 },
    totalproduction: { min: 10000, max: 5000000 },
    employees: { min: 5, max: 10000 },
    wage: { min: 5, max: 20 },
    expectedoee: { min: 0, max: 100 },
    //potentialsavings: { min: 6, max: 24 },
  }


  private updateSlider = (ev, id) => {

    // const range = document.querySelector('.range')
    // const thumb = document.querySelector('.thumb') as HTMLElement


    // const thumb = document.querySelector(`#${id}-thumb`) as HTMLElement;
    // const track = document.querySelector(`#${id}-track-inner`) as HTMLElement;
    const value = ev.target.value;
    let test = document.querySelector(`#${id}`) as any;
    test.value = value;

    this.updateSliderProgrammatically(id, value)


    // this.defaults[`${id}`] = value;
  }

  private onChangeInputManually(ev, sliderid: string) {
    const value = ev.target.value;
    this.updateSliderProgrammatically(sliderid, value);
  }

  componentDidLoad() {
    for (let defaultvalue in this.defaults) {
      this.updateSliderProgrammatically(defaultvalue, this.defaults[defaultvalue]);
    }
  }
  private updateSliderProgrammatically(sliderid: string, value: any) {
    const thumb = document.querySelector(`#${sliderid}-thumb`) as HTMLElement
    const track = document.querySelector(`#${sliderid}-track-inner`) as HTMLElement
    // thumb.style.left = `${value}%`
    // thumb.style.transform = `translate(-${value}%, -50%)`
    // track.style.width = `${value}%`

    // 
    //

    const min = this.values[sliderid].min;
    const max = this.values[sliderid].max;

    const newValue = ((value - min) * 100) / (max - min)

    thumb.style.left = `${newValue}%`
    thumb.style.transform = `translate(-${newValue}%, -50%)`
    track.style.width = `${newValue}%`;

    this.defaults[sliderid] = value;
    this.calculateCostReduction();
  }

  private calculateCostReduction() {

    const B2 = typeof this.defaults.workingdays == 'string' ? parseInt(this.defaults.workingdays) : this.defaults.workingdays;
    const B3 = typeof this.defaults.workinghours == 'string' ? parseInt(this.defaults.workinghours) : this.defaults.workinghours;
    const B6 = typeof this.defaults.wage == 'string' ? parseInt(this.defaults.wage) : this.defaults.wage;
    const B5 = typeof this.defaults.employees == 'string' ? parseInt(this.defaults.employees) : this.defaults.employees;
    const B7 = typeof this.defaults.expectedoee == 'string' ? parseInt(this.defaults.expectedoee) : this.defaults.expectedoee;
    const B1 = typeof this.defaults.initialoee == 'string' ? parseInt(this.defaults.initialoee) : this.defaults.initialoee;
    const B4 = typeof this.defaults.totalproduction == 'string' ? parseInt(this.defaults.totalproduction) : this.defaults.totalproduction;
    const reductionCosts = (B2 * B3 * B6 * B5 * (B7 - B1)) * 2;
    let totalProductionIncrease = +B4 * B7 / B1 - B4;

    let potentialSavings = +B2 * B3 * B6 * B5 * (B7 - B1);

    // console.log(reductionCosts);
    let savings = document.getElementById("potential-savings") as any;
    savings.value = potentialSavings > 0 ? Intl.NumberFormat('en-US').format(potentialSavings / 100) : "0";
    // document.getElementById("cost-reduction").innerHTML = reductionCosts > 0 ? `$${Number(reductionCosts / 100)}` : "$0";
    document.getElementById("cost-reduction").innerHTML = reductionCosts > 0 ? `$${Intl.NumberFormat('en-US').format(reductionCosts / 100)}` : "$0";
    document.getElementById("total-production-increase").innerHTML = totalProductionIncrease > 0 ? Intl.NumberFormat('en-US').format(Number(totalProductionIncrease.toFixed(0))) : "0";
  }
  scrollToAnchor(url) {
    let id = '#' + url;
    var element_to_scroll_to = this.element.querySelector(id);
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
    modal.modallang = this.casestudy_lang;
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
    modal.language = this.casestudy_lang;
    document.body.append(modal);
  }

  render() {
    return (
      <Host>
        <section class="case-banner in-down">
          <h1 class="oeeasy-case-title">
            {this.dictionary[this.casestudy_lang].title1}
          </h1>
          <h1 class="oeeasy-case-title">
            {this.dictionary[this.casestudy_lang].title2}
          </h1>
          <p class="oeeasy-case-subtitle">
            {this.dictionary[this.casestudy_lang].subtitle1}
          </p>
          <p class="oeeasy-case-subtitle">
            {this.dictionary[this.casestudy_lang].subtitle2}
          </p>
        </section>

        <section class="case-study shadow-sm">
          <h5 class="section-subtitle orange">{this.dictionary[this.casestudy_lang].casestudy}</h5>
          <h4 class="section-title">{this.dictionary[this.casestudy_lang].bottlefillingline}</h4>
          <p class="sm-only blue">
            {this.dictionary[this.casestudy_lang].bottlefillinglineexperience}
          </p>
          <div class="oeeasy-card-container">

            <div class="oeeasy-card">
              <div class="card-front">
                <img class="oee-card-image" width="134" height="134" loading="lazy" src="/assets/icons/SVG/setup-oeeasy-icon.svg" alt={this.altTexts[this.casestudy_lang].setup} />
                <div class="card-front-title">
                  {this.dictionary[this.casestudy_lang].setup}
                </div>
              </div>
              <div class="card-back">
                <div class="card-back-title">
                  {this.dictionary[this.casestudy_lang].setup}
                </div>
                <p class="card-back-text">
                  {this.dictionary[this.casestudy_lang].setuptext}
                </p>
              </div>
            </div>


            <div class="oeeasy-card">
              <div class="card-front">
                <img class="oee-card-image" width="134" height="134" loading="lazy" src="/assets/icons/SVG/data-capture-icon.svg" alt={this.altTexts[this.casestudy_lang].datacaptured} />
                <div class="card-front-title">
                  {this.dictionary[this.casestudy_lang].datacaptured}
                </div>
              </div>
              <div class="card-back">
                <div class="card-back-title">
                  {this.dictionary[this.casestudy_lang].datacaptured}
                </div>
                <p class="card-back-text">
                  {this.dictionary[this.casestudy_lang].datacapturedtext}
                </p>
              </div>
            </div>

            <div class="oeeasy-card">
              <div class="card-front">
                <img class="oee-card-image" width="134" height="134" loading="lazy" src="/assets/icons/SVG/time-frame-icon.svg" alt={this.altTexts[this.casestudy_lang].timeframe} />
                <div class="card-front-title">
                  {this.dictionary[this.casestudy_lang].timeframe}
                </div>
              </div>
              <div class="card-back">
                <div class="card-back-title">
                  {this.dictionary[this.casestudy_lang].timeframe}
                </div>
                <p class="card-back-text">
                  {this.dictionary[this.casestudy_lang].timeframetext}
                </p>
              </div>
            </div>
          </div>
          <button onClick={() => this.scrollToAnchor('oeereportssection')} class="see-results-button">
            {this.dictionary[this.casestudy_lang].seetheresults}
          </button>
        </section>


        <section id="oeereportssection" class="oee-reports-section shadow-sm">
          <h4 class="oeeasy-section-subtitle orange">
            {this.dictionary[this.casestudy_lang].reportsandcharts}
          </h4>
          <h5 class="oeeasy-section-title blue">
            {this.dictionary[this.casestudy_lang].impactonproduction
            }
          </h5>
          {
            this.casestudy_lang === 'en' ?
              <div class="case-study-charts-container">


                <picture>
                  <source type="image/webp" srcSet="/assets/oee-calculation-chart-english.webp" />
                  <source type="image/jpg" srcSet="/assets/oee-calculation-chart-english.png" />
                  <img width="1000" height="546" loading="lazy" class="full-width-chart" src="/assets/oee-calculation-chart-english.jpg" alt={this.altTexts[this.casestudy_lang].oeecalculation} />
                </picture>
                <p class="case-chart-text">
                 {this.dictionary[this.casestudy_lang].oeeincrease}
                </p>
                <picture>
                  <source type="image/webp" srcSet="/assets/loss-and-gain-chart-english.webp" />
                  <source type="image/jpg" srcSet="/assets/loss-and-gain-chart-english.png" />
                  <img width="1000" height="546" loading="lazy" class="full-width-chart" src="/assets/loss-and-gain-chart-english.jpg" alt={this.altTexts[this.casestudy_lang].lossandgain} />
                </picture>
                <p class="case-chart-text">
                  {this.dictionary[this.casestudy_lang].lossreduction}
                </p>
              </div>


              :

              <div class="case-study-charts-container">


                <picture>
                  <source type="image/webp" srcSet={`/assets/oee-calculation-chart-${this.casestudy_lang}.webp`} />
                  <source type="image/jpg" srcSet={`/assets/oee-calculation-chart-${this.casestudy_lang}.png`} />
                  <img width="1000" height="546" loading="lazy" class="full-width-chart" src={`/assets/oee-calculation-chart-${this.casestudy_lang}.jpg`} alt={this.altTexts[this.casestudy_lang].oeecalculation} />
                </picture>
                <p class="case-chart-text">
                {this.dictionary[this.casestudy_lang].oeeincrease}
                </p>
                <picture>
                  <source type="image/webp" srcSet={`/assets/loss-and-gain-chart-${this.casestudy_lang}.webp`} />
                  <source type="image/jpg" srcSet={`/assets/loss-and-gain-chart-${this.casestudy_lang}.png`} />
                  <img width="1000" height="546" loading="lazy" class="full-width-chart" src={`/assets/loss-and-gain-chart-${this.casestudy_lang}.jpg`} alt={this.altTexts[this.casestudy_lang].lossandgain} />
                </picture>
                <p class="case-chart-text">
                  {this.dictionary[this.casestudy_lang].lossreduction}
                </p>
              </div>

          }

        </section>
        <section class="oee-reports-section shadow-sm small">
          <h4 class="oeeasy-section-subtitle always-center orange">
            {this.dictionary[this.casestudy_lang].reportsandcharts}
          </h4>
          <h5 class="oeeasy-section-title always-center blue">
            {this.dictionary[this.casestudy_lang].results}
          </h5>
          <div class="results-data">
            <div class="saved-hours">
              <p class="blue hours-number">800</p>
              <p class="blue hours-saved">{this.dictionary[this.casestudy_lang].hourssaved}</p>
            </div>
            <p class="result-text">
              {this.dictionary[this.casestudy_lang].resultstext}
            </p>
          </div>
        </section>
        <section class="contact-our-experts">
          <div class="experts-text-container">
            <div>
              <h5 class="larger-subtitle orange left">
                {this.dictionary[this.casestudy_lang].contactourexperts}
              </h5>
              <h4 class="larger-title blue left">
                {this.dictionary[this.casestudy_lang].improvewithoeeasy}
              </h4>
            </div>
            {
                this.casestudy_lang == 'en' ?
                  <div onClick={() => this.openForm()} class="schedule-demo-button">
                    {this.dictionary[this.casestudy_lang].scheduleademo}
                  </div>
                  :
                  <div class="schedule-demo-button">
                    <a target='_blank' href='https://meetings.hubspot.com/julian-emanuel/julian-emanueldemo-4i-oeeasy?uuid=d590351f-43a8-440b-8f3f-60268f318d9d'>
                    {this.dictionary[this.casestudy_lang].scheduleademo}
                    </a>
                  </div>
              }
   
          </div>
          {/* <div class="experts-image-container"> */}
          <img class="experts-image" width="1800" height="982" src="/assets/oeeasy-cross-platform-software.png" alt={this.altTexts[this.casestudy_lang].crossplatform} />
          {/* </div> */}

        </section>
        <section id="oee-calculator" class="oee-calculator-section">
          <div class="subsection shadow top">
            <h5 class="oeeasy-section-subtitle orange">
              {this.dictionary[this.casestudy_lang].oeecalculator}
            </h5>
            <h4 class="oeeasy-section-title blue">
              {this.dictionary[this.casestudy_lang].learnhowmuch}
            </h4>
          </div>

          <div class="subsection shadow">
            <div class="item-wrapper">
              <div class="input-wrapper">
                <input id="initialoee" onChange={(ev) => this.onChangeInputManually(ev, "initialoee")} type="number" value={this.defaults.initialoee} />
                <div class="wrap">
                  <input type="range" class="range" min={this.values.initialoee.min} max={this.values.initialoee.max} step="1" value={this.defaults.initialoee} onInput={(ev) => this.updateSlider(ev, "initialoee")} />
                  <div class="track">
                    <div id="initialoee-track-inner" class="track-inner"></div>
                  </div>
                  <div id="initialoee-thumb" class="thumb"></div>
                </div>
              </div>
              <div class="calculator-text-container">
                <p class="calculator-text title">{this.dictionary[this.casestudy_lang].initialoee}</p>
                <p class="calculator-text note">{this.dictionary[this.casestudy_lang].averagepercentage}</p>
              </div>
            </div>



            <div class="item-wrapper">
              <div class="input-wrapper">
                <input id="workingdays" onChange={(ev) => this.onChangeInputManually(ev, "workingdays")} type="number" value={this.defaults.workingdays} />
                <div class="wrap">
                  <input type="range" class="range" min={this.values.workingdays.min} max={this.values.workingdays.max} step="1" value={this.defaults.workingdays} onInput={(ev) => this.updateSlider(ev, "workingdays")} />
                  <div class="track">
                    <div id="workingdays-track-inner" class="track-inner"></div>
                  </div>
                  <div id="workingdays-thumb" class="thumb"></div>
                </div>
              </div>
              <div class="calculator-text-container">
                <p class="calculator-text title">{this.dictionary[this.casestudy_lang].workingdays}</p>
                <p class="calculator-text note">{this.dictionary[this.casestudy_lang].workingdays2}</p>
              </div>
            </div>

            <div class="item-wrapper">
              <div class="input-wrapper">
                <input id="workinghours" onChange={(ev) => this.onChangeInputManually(ev, "workinghours")} type="number" value={this.defaults.workinghours} />
                <div class="wrap">
                  <input type="range" class="range" min={this.values.workinghours.min} max={this.values.workinghours.max} step="1" value={this.defaults.workinghours} onInput={(ev) => this.updateSlider(ev, "workinghours")} />
                  <div class="track">
                    <div id="workinghours-track-inner" class="track-inner"></div>
                  </div>
                  <div id="workinghours-thumb" class="thumb"></div>
                </div>
              </div>
              <div class="calculator-text-container">
                <p class="calculator-text title">{this.dictionary[this.casestudy_lang].workinghours}</p>
                <p class="calculator-text note">{this.dictionary[this.casestudy_lang].workinghours2}</p>
              </div>
            </div>


            <div class="item-wrapper">
              <div class="input-wrapper">
                <input id="totalproduction" onChange={(ev) => this.onChangeInputManually(ev, "totalproduction")} type="number" value={this.defaults.totalproduction} />
                <div class="wrap">
                  <input type="range" class="range" min={this.values.totalproduction.min} max={this.values.totalproduction.max} step="1" value={this.defaults.totalproduction} onInput={(ev) => this.updateSlider(ev, "totalproduction")} />
                  <div class="track">
                    <div id="totalproduction-track-inner" class="track-inner"></div>
                  </div>
                  <div id="totalproduction-thumb" class="thumb"></div>
                </div>
              </div>
              <div class="calculator-text-container">
                <p class="calculator-text title">{this.dictionary[this.casestudy_lang].totalproduction}</p>
                <p class="calculator-text note">{this.dictionary[this.casestudy_lang].totalproduction2}</p>
              </div>
            </div>

            <div class="item-wrapper">
              <div class="input-wrapper">
                <input id="employees" onChange={(ev) => this.onChangeInputManually(ev, "employees")} type="number" value={this.defaults.employees} />
                <div class="wrap">
                  <input type="range" class="range" min={this.values.employees.min} max={this.values.employees.max} step="1" value={this.defaults.employees} onInput={(ev) => this.updateSlider(ev, "employees")} />
                  <div class="track">
                    <div id="employees-track-inner" class="track-inner"></div>
                  </div>
                  <div id="employees-thumb" class="thumb"></div>
                </div>
              </div>
              <div class="calculator-text-container">
                <p class="calculator-text title">{this.dictionary[this.casestudy_lang].totalemployees}</p>
                <p class="calculator-text note">{this.dictionary[this.casestudy_lang].totalemployees2}</p>
              </div>
            </div>

            <div class="item-wrapper">
              <div class="input-wrapper">
                <input id="wage" onChange={(ev) => this.onChangeInputManually(ev, "wage")} type="number" value={this.defaults.wage} />
                <div class="wrap">
                  <input type="range" class="range" min={this.values.wage.min} max={this.values.wage.max} step="1" value={this.defaults.wage} onInput={(ev) => this.updateSlider(ev, "wage")} />
                  <div class="track">
                    <div id="wage-track-inner" class="track-inner"></div>
                  </div>
                  <div id="wage-thumb" class="thumb"></div>
                </div>
              </div>
              <div class="calculator-text-container">
                <p class="calculator-text title">{this.dictionary[this.casestudy_lang].hourlywage}</p>
                <p class="calculator-text note">{this.dictionary[this.casestudy_lang].averagepayment}</p>
              </div>
            </div>


          </div>
          <div class="subsection bottom">
            <div class="item-wrapper">
              <div class="input-wrapper">
                <input id="expectedoee" onChange={(ev) => this.onChangeInputManually(ev, "expectedoee")} type="number" value={this.defaults.expectedoee} />
                <div class="wrap">
                  <input type="range" class="range" min="0" max="100" step="1" value={this.defaults.expectedoee} onInput={(ev) => this.updateSlider(ev, "expectedoee")} />
                  <div class="track">
                    <div id="expectedoee-track-inner" class="track-inner"></div>
                  </div>
                  <div id="expectedoee-thumb" class="thumb"></div>
                </div>
              </div>
              <div class="calculator-text-container">
                <p class="calculator-text title">{this.dictionary[this.casestudy_lang].expectedoee}</p>
                <p class="calculator-text note">{this.dictionary[this.casestudy_lang].averagepercentage}</p>
              </div>
            </div>

            <div class="item-wrapper">
              <div class="input-wrapper">
                <input id="potential-savings" type="text" disabled />
                <div class="wrap">

                </div>
              </div>
              <div class="calculator-text-container">
                <p class="calculator-text title">{this.dictionary[this.casestudy_lang].potentialsavings}</p>
                <p class="calculator-text note">{this.dictionary[this.casestudy_lang].averagepayment}</p>
              </div>
            </div>
          </div>
          <div class="subsection orange-background savings-subsection top bottom">
            <div>
              <p class="calculator-text white savings" id="cost-reduction"></p>
              <p class="calculator-text white title">{this.dictionary[this.casestudy_lang].costreduction}</p>
              <p class="calculator-text white note">{this.dictionary[this.casestudy_lang].yearmoney}</p>
            </div>
            <div>
              <p class="calculator-text white savings" id="total-production-increase"></p>
              <p class="calculator-text white title">{this.dictionary[this.casestudy_lang].productionincrease}</p>
              <p class="calculator-text white note">{this.dictionary[this.casestudy_lang].yearkg}</p>
            </div>
          </div>
        </section>
        <oeeasy-footer _lang={this.casestudy_lang}></oeeasy-footer>
      </Host>
    );
  }

}
