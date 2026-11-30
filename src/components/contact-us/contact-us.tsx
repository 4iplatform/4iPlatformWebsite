import { Component, Host, h, Prop } from '@stencil/core';

@Component({
  tag: 'contact-us',
  styleUrl: 'contact-us.css',
})
export class ContactUs {
  @Prop() contactLang: string = "en" || "es" || "pt";
  private dictionary = {
    en: {
      title: "DIGITALIZE YOUR DATA WITH 4i PLATFORM",
      subtitle: "We would like to introduce you how our solutions can be integrated into your operations and help your company reach new levels of performance.",
      contactus: "CONTACT US",
      direction: "600 Old Pond Rd, Suite 505A, Bridgeville, PA 15017, United States",
      bookdemo: "BOOK A DEMO",
      ourpartners: "OUR PARTNERS",
      AR: "Argentina",
      BR: "Brazil",
      CL: "Chile",
      CO: "Colombia",
      DO: "Dominican Republic",
      EC: "Ecuador",
      SV: "El Salvador",
      GT: "Guatemala",
      MX: "Mexico",
      PE: "Peru",
      UY: "Uruguay",
      ES: "Spain"
    },
    es: {
      title: "DIGITALICE SUS DATOS CON 4i PLATFORM ",
      subtitle: "Nos encantaría presentarle cómo nuestras soluciones pueden integrarse en sus operaciones y acompañar a su empresa para alcanzar nuevos niveles de rendimiento.",
      contactus: "CONTACTO",
      direction: "600 Old Pond Rd, Suite 505A, Bridgeville, PA 15017, Estados Unidos",
      bookdemo: "AGENDE SU DEMO",
      ourpartners: "PARTNERS",
      AR: "Argentina",
      BR: "Brasil",
      CL: "Chile",
      CO: "Colombia",
      DO: "República Dominicana",
      EC: "Ecuador",
      SV: "El Salvador",
      GT: "Guatemala",
      MX: "México",
      PE: "Perú",
      UY: "Uruguay",
      ES: "España"
    },
    pt: {
      title: "DIGITALIZE SEUS DADOS COM 4i PLATFORM",
      subtitle: "Gostaríamos de apresentar a você como nossas soluções podem se integrar às suas operações e ajudar sua empresa a atingir novos níveis de desempenho.",
      contactus: "CONTATE-NOS",
      direction: "600 Old Pond Rd, Suite 505A, Bridgeville, PA 15017, Estados Unidos",
      bookdemo: "AGENDE SUA DEMO",
      ourpartners: "PARTNERS",
      AR: "Argentina",
      BR: "Brasil",
      CL: "Chile",
      CO: "Colômbia",
      DO: "República Dominicana",
      EC: "Equador",
      SV: "El Salvador",
      GT: "Guatemala",
      MX: "México",
      PE: "Peru",
      UY: "Uruguai",
      ES: "Espanha"
    }
  }
  private partners = [
    { country: "AR", partner_list: [{ name: "Ampexa S.A.", mail: "info@ampexa.com", phone: "" }] },
    { country: "BR", partner_list: [{ name: "PID", mail: "nelson@pidbrasil.com.br", phone: "(43) 3348 2908" }] },
    { country: "CL", partner_list: [{ name: "Sepici", mail: "raulhoyas@sepici.cl", phone: "(56) 9 5008 3509" }] },
    { country: "CO", partner_list: [{ name: "NVS", mail: "william.martinez@nvsautomatizacion.com", phone: "(57) 601 7176133" }] },
    { country: "DO", partner_list: [{ name: "InfoNovacion", mail: "info@infonovacion.com", phone: "(829) 546-8014" }] },
    { country: "EC", partner_list: [{ name: "Solest", mail: "info@solest.ec", phone: "(593) 988 012 415" }] },
    { country: "SV", partner_list: [{ name: "Nelson Zamora", mail: "", phone: "(503) 6074-7831" }] },
    { country: "GT", partner_list: [{ name: "Ingenieria LLS", mail: "info@ingenierialls.com", phone: "(502) 2306 9087" }] },
    { country: "MX", partner_list: [{ name: "Gerardo Arroyo", mail: "", phone: "(52) 1 442 822 6932" }] },
    { country: "PE", partner_list: [{ name: "Proinbus", mail: "ventas@proinbus.com", phone: "(511) 968 479 620" }] },
    { country: "UY", partner_list: [{ name: "Ingema", mail: "info@ingema.com.uy", phone: "(598) 98 999 133" }] },
    { country: "ES", partner_list: [{ name: "Salmec Automation", mail: "", phone: "(34) 918 706 909" }] }
  ]

  displayModal(modalcontent: string) {
    // this.displayModalItem = true;
    let modalEl = document.querySelector('modal-component');
    if (modalEl) {
      modalEl.remove();
    }
    const modal: HTMLModalComponentElement = document.createElement('modal-component');
    modal.visible = true;
    modal.modallang = this.contactLang;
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
    modal.language = this.contactLang;
    document.body.append(modal);
  }

  render() {
    return (
      <Host>
        <div id="contact-banner">
          <div class="contact-banner-container in-down">
            <div class="contact-banner-text">
              <h1>{this.dictionary[this.contactLang].title}</h1>
              <p>{this.dictionary[this.contactLang].subtitle}</p>
              <div class="contact-form-button">
                <a target='_blank' href='https://4iplatform.com/meet'>
                  {this.dictionary[this.contactLang].bookdemo}
                </a>
              </div>
            </div>
          </div>
        </div>
        <div id="contact-us-info">
          <div class="contact-us-container">
            <div class="contact-map-container">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d760.1337046240936!2d-80.12234427075128!3d40.35266422073119!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88345738f07f3827%3A0x1053437640e5aba3!2s4i%20Platform!5e0!3m2!1sen!2sar!4v1619036186390!5m2!1sen!2sar" width="600" height="450" style={{ border: "0" }} loading="lazy"></iframe>
            </div>

            <div class="contact-information">
              <div>
                <h4>
                  {this.dictionary[this.contactLang].contactus}
                </h4>
                <h5>4i PLATFORM</h5>
              </div>
              <p>{this.dictionary[this.contactLang].direction} <br /> +1 412 257 1505 <br />
                <a href="mailto:sales@4iplatform.com">sales@4iplatform.com</a>
                <br /><a href="https://www.4iplatform.com">www.4iplatform.com</a></p>
              <div class="contact-demo-btn button orange">
                <a target="_blank" href="https://4iplatform.com/meet" class="">
                  <div class="uppercase-text">{this.dictionary[this.contactLang].bookdemo}</div>
                </a>
              </div>

              <div>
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

              </div>
            </div>
          </div>
        </div>
        <div class="partners-information">
          <h4>{this.dictionary[this.contactLang].ourpartners}</h4>
          <div class="partners-container">
            {this.partners.map((item) => (
              <div key={item.country} class="">
                <div class="partner-location">
                  {this.dictionary[this.contactLang][item.country]?.toUpperCase() || item.country.toUpperCase()}
                </div>
                {item.partner_list && item.partner_list.length > 0 && (
                  <div class="partner">
                    {item.partner_list.map((partner) => (
                      <div key={partner.name}>
                        <div class="partner-name">{partner.name}</div>
                        <div class="partner-info">
                          <div>{partner.mail}</div>
                          <div>{partner.phone}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <footer-component _lang={this.contactLang}>
        </footer-component>
      </Host>
    );
  }

}
