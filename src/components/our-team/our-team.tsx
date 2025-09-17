import { Component, Host, h, Prop } from '@stencil/core';

@Component({
  tag: 'our-team',
  styleUrl: 'our-team.css',
  // shadow: true,
})
export class OurTeam {
  @Prop() _lang: string = "en" || "es" || "pt";
  @Prop() modal_item: boolean;

  private teamdictionary = {
    en: {
      aboutus: "About us",
      meetourteam: "MEET OUR TEAM",
      abolivar: "CEO",
      mmihitarian: "COO",
      cagostino: "CTO",
      jpassamonte: "CFO"
    },
    es: {
      aboutus: "Quiénes somos",
      meetourteam: "CONOZCA A NUESTRO EQUIPO",
      abolivar: "CEO",
      mmihitarian: "COO",
      cagostino: "CTO",
      jpassamonte: "CFO"
    },
    pt: {
      aboutus: "Quem somos",
      meetourteam: "CONHEÇA NOSSO EQUIPE",
      abolivar: "CEO",
      mmihitarian: "COO",
      cagostino: "CTO",
      jpassamonte: "CFO"
    }
  }

  render() {
    return (
      <Host>
        <div class="our-team-container">
          <div class="info team-title">
            {/* <h5>{this.teamdictionary[this._lang].aboutus}</h5> */}
            <h4>{this.teamdictionary[this._lang].meetourteam}</h4>
          </div>
          <div class="the-team">
            <div class="team-member">
              <img class="clip-circle" src="/assets/AndresBolivar.jpg" alt="Andres Bolivar" />
              <div class="member-name">Andres Bolivar</div>
              <div class="member-position">{this.teamdictionary[this._lang].abolivar}</div>
            </div>
            <div class="team-member">
              <img class="clip-circle" src="/assets/CesarAgostino.jpg" alt="Cesar Agostino" />
              <div class="member-name">Cesar Agostino</div>
              <div class="member-position">{this.teamdictionary[this._lang].cagostino}</div>
            </div>
            <div class="team-member">
              <img class="clip-circle" src="/assets/MaximilianoMihitarian.jpg" alt="Maximiliano Mihitarian" />
              <div class="member-name">Maximiliano Mihitarian</div>
              <div class="member-position">{this.teamdictionary[this._lang].mmihitarian}</div>
            </div>
            <div class="team-member">
              <img class="clip-circle" src="/assets/JorgePassamonte.jpg" alt="Jorge Passamonte" />
              <div class="member-name">Jorge Passamonte</div>
              <div class="member-position">{this.teamdictionary[this._lang].jpassamonte}</div>
            </div>
            <div class="team-member">
              <img class="clip-circle" src="/assets/JulianVelasco.jpg" alt="Julián Velasco" />
              <div class="member-name">Julián Velasco</div>
              <div class="member-position">Sales Manager</div>
            </div>
            <div class="team-member">
              <img class="clip-circle" src="/assets/MarceloMecozzi.jpg" alt="Marcelo Mecozzi" />
              <div class="member-name">Marcelo Mecozzi</div>
              <div class="member-position">Platform Product Manager</div>
            </div>
            <div class="team-member">
              <img class="clip-circle" src="/assets/GustavoFigari.jpg" alt="Gustavo Figari" />
              <div class="member-name">Gustavo Figari</div>
              <div class="member-position">CCO</div>
            </div>
          </div>
        </div>
      </Host>
    );
  }

}
