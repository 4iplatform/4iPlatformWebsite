import { Component, Host, h, Prop } from '@stencil/core';

@Component({
  tag: 'site-root',
  styleUrl: 'site-root.css',
  // shadow: true,
})
export class SiteRoot {
  @Prop() _lang: string = "en" || "es";
  render() {
    return (
      <Host>
        <div id="container" class="container">
          <header-component _headerlang={this._lang}></header-component>
          <main style={{ overflowX: 'hidden', position: 'relative' }}>
            <stencil-router>
              <stencil-route-switch scrollTopOffset={1}>
                {/* <stencil-route-switch> */}
                <stencil-route url="/" component="oeeasy-home" componentProps={{ oeeasy_lang: this._lang }}></stencil-route>
                <stencil-route url={`/${this._lang}/`} component="app-home" exact={true} componentProps={{ _homelang: this._lang }} />
                <stencil-route url={`/${this._lang}/data-collection`} component="data-collection" componentProps={{ _lang: this._lang }} />
                <stencil-route url={`/${this._lang}/data-processing`} component="data-processing" componentProps={{ _procLang: this._lang }} />
                <stencil-route url={`/${this._lang}/data-applications`} component="data-applications" componentProps={{ applicLang: this._lang }} />
                <stencil-route url={`/${this._lang}/tools`} component="tools-4i" componentProps={{ toolsLang: this._lang }} />
                <stencil-route url={`/${this._lang}/use-cases`} component="use-cases" componentProps={{ casesLang: this._lang }} />
                <stencil-route url={`/${this._lang}/contact-us`} component="contact-us" componentProps={{ contactLang: this._lang }} />
                {/* <stencil-route url="/carousel" component="carousel-component" /> */}
              </stencil-route-switch>
            </stencil-router>
          </main>
          <div class="whatsapp-icon-container">
            <a href="https://wa.me/+5491138307253" target="_blank" rel="noreferrer">
              <img src="/assets/icons/SVG/Icono-Whatsapp.svg" alt="whatsapp contact" />
            </a>
          </div>
        </div>
      </Host>
    );
  }

}
