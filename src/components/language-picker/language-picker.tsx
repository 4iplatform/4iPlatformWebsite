import { Component, Host, Prop, Watch, h } from '@stencil/core';
import { RouterHistory, LocationSegments, injectHistory } from '@stencil/router';
@Component({
  tag: 'language-picker',
  styleUrl: 'language-picker.css'
  // shadow: true,
})
export class LanguagePicker {

  @Prop() _pickerlang: string = "en" || "es" || "pt";
  private currentRoute = "/";
  @Prop() history: RouterHistory;
  @Prop() location: LocationSegments;

  @Watch('location')
  locationChanged(newValue: LocationSegments) {
    const path = newValue.pathname;
    if (path == "/" || path == "/es" || path == "/pt"
      || path == "/es/" || path == "/pt/"
    ) {
      this.currentRoute = "/";
      return;
    }

    if (path.startsWith("/es/") || path.startsWith("/pt/")) {
      this.currentRoute = path.substring(3);

    }else{ this.currentRoute = path;}

    // console.log('The new location info is: ', newValue);
    // console.log('The old location info is: ', oldValue);
  }
  private options = ["en", "es", "pt"]
  private languagesdict = {
    "en": "English",
    "es": "Español",
    "pt": "Português"
  }
  private languagesroutes = {
    en: "",
    es: "/es",
    pt: "/pt"
  }
  changeLang(lang) {
    console.log(this.history);
    if (window && window.localStorage) {
      window.localStorage.setItem("currentLang", lang);
    }
  }
  render() {
    return (
      <Host class={"language-picker"}>
        <div class="current-language">
          <span class={`${this._pickerlang} language-option`}>
            {this.languagesdict[this._pickerlang]}
          </span>
        </div>
        <ul>
          {this.options.map(lang => {
            if (lang !== this._pickerlang) {
              return <li>
                <a onClick={() => this.changeLang(lang)} href={`${this.languagesroutes[lang]}${this.currentRoute}`} class={`${lang} language-option`}>
                  {this.languagesdict[lang]}
                </a>
              </li>
            }
            return null
          })}
        </ul>

      </Host>
    );
  }

}
injectHistory(LanguagePicker);