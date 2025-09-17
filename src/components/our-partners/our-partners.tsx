import { Component, Host, h, Prop } from '@stencil/core';

@Component({
  tag: 'our-partners',
  styleUrl: 'our-partners.css',
  // shadow: true,
})
export class OurPartners {

  @Prop() _lang : string = "en" || "es";
  private partnersdictionary = {
    en : {
      contactour : "Contact our",
      resellers : "RESELLERS",
      eeuucanmex : "USA, CANADA, MEXICO",
      europe : "EUROPE",
      partners : "PARTNERS"
    },
    es : {
      contactour : "Nuestros",
      resellers : "COMERCIANTES",
      eeuucanmex : "EEUU, CANADÁ, MÉXICO",
      europe : "EUROPA",
      partners : "SOCIOS"
    }
  }


  render() {
    return (
      <Host>
        <div class="our-partners-container">
          <div class="resellers">
            <div class="resellers-title info">
              <h5>{this.partnersdictionary[this._lang].contactour}</h5>
              <h4>{this.partnersdictionary[this._lang].resellers}</h4>
            </div>
            <div class="reseller-items-container">
              <div class="reseller-location">{this.partnersdictionary[this._lang].eeuucanmex}</div>
              <div class="reseller">
                <div class="reseller-name">Australtek</div>
                <div class="reseller-info">iot4i@australtek.com <br /> www.australtek.com <br /> 412-257-1505</div>
              </div>
              <div class="reseller-location">LATAM</div>
              <div class="reseller">
                <div class="reseller-name">AMPEXA</div>
                <div class="reseller-info">ventas@ampexa.com <br /> www.ampexa.com <br /> +54 11 5263-0263</div>
              </div>
              <div class="reseller-location">{this.partnersdictionary[this._lang].europe}</div>
              <div class="reseller">
                <div class="reseller-name">Dasel SL</div>
                <div class="reseller-info">info@daselsistemas.com <br /> www.daselsistemas.com <br /> Tel. +34 91 870 64 27</div>
              </div>
            </div>
          </div>

          <div class="partners">
            <div class="partners-title info">
              <h5>{this.partnersdictionary[this._lang].contactour}</h5>
              <h4>{this.partnersdictionary[this._lang].partners}</h4>
            </div>
            <div class="partner-items-container">
              <div class="partner">
                <div class="partner-name">Quantia S.A.</div>
                <div class="partner-info">www.quantia.com.ar</div>
              </div>

              <div class="partner">
                <div class="partner-name">IKOP</div>
                <div class="partner-info">www.ikop.com.ar</div>
              </div>

              <div class="partner">
                <div class="partner-name">Hitec S.R.L.</div>
                <div class="partner-info">www.hitec.com.ar</div>
              </div>
              <div class="partner">
                <div class="partner-name">eProC SRL</div>
                <div class="partner-info">www.eprocsrl.com.ar</div>
              </div>
              <div class="partner">
                <div class="partner-name">SEPICI Ingeniería Integral SpA</div>
                <div class="partner-info">sepici.cl</div>
              </div>
            </div>

          </div>
        </div>
      </Host>
    );
  }

}
