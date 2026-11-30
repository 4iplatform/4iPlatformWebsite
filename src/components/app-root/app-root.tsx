import { Component, h, Element, Listen, Prop, Host, Fragment } from '@stencil/core';
// import { Helmet } from '@stencil/helmet'
@Component({
  tag: 'app-root',
  styleUrl: 'app-root.css',
  // shadow: true,
})

export class AppRoot {
  /*
  EN SETTINGS
  */
  // @Prop() _lang: string = "en";
  // _route: string = "/";
  @Prop() _lang: string = "en";
  @Prop()_route: string = "/";
  /*
ES SETTINGS
*/
  // @Prop() _lang: string ="es"; 
  // _route: string = "/es/";

  @Element() element: HTMLElement;
  // OpenCloseMenu() {
  //   let menu = this.element.querySelector('.small-screen-menu');
  //   menu.classList.contains('visible') ? menu.classList.remove('visible') : menu.classList.add('visible');
  // }
  @Listen('modalOpen', { target: 'document' })
  modalOpenHandler(event: CustomEvent<any>) {
    // console.log('Received the custom modalOpen event: ', event.detail);

    if (event.detail == true) {
      document.body.classList.contains('hide-overflow') ? null : document.body.classList.add('hide-overflow');
    } else if (event.detail == false) {
      document.body.classList.contains('hide-overflow') ? document.body.classList.remove('hide-overflow') : null;
    }
  }
  render() {
    return (
      <Host>

        <div id="container" class="container">
          <header-component _headerlang={this._lang}></header-component>
          <main style={{ overflowX: 'hidden', position: 'relative' }}>
            <stencil-router>
              <stencil-route></stencil-route>
              <stencil-route-switch scrollTopOffset={1}>
                {/* 
                ES SETTINGS
                 */}
                  {
                  this._lang !== "en" ?
                  <Fragment>
                    <stencil-route url="/" component="app-redirect" exact={true} componentProps={{ redLang: this._lang }} />
                    <stencil-route url={`/${this._lang}/`} component="app-home" exact={true} componentProps={{ _homelang: this._lang, _route: this._route }} />
                    <stencil-route url={`/${this._lang}`} component="app-home" exact={true} componentProps={{ _homelang: this._lang, _route: this._route }} />
                    <stencil-route url={`/${this._lang}/data-collection`} component="data-collection" componentProps={{ _lang: this._lang, _route: this._route }} />
                    <stencil-route url={`/${this._lang}/data-processing`} component="data-processing" componentProps={{ _procLang: this._lang, _route: this._route }} />
                    <stencil-route url={`/${this._lang}/data-applications`} component="data-applications" componentProps={{ applicLang: this._lang, _route: this._route }} />
                    <stencil-route url={`/${this._lang}/tools`} component="tools-4i" componentProps={{ toolsLang: this._lang }} />
                    <stencil-route url={`/${this._lang}/use-cases`} component="use-cases" componentProps={{ casesLang: this._lang }} />
                    <stencil-route url={`/${this._lang}/contact-us`} component="contact-us" componentProps={{ contactLang: this._lang }} />
                    {this._lang === "es" && <stencil-route url="/es/rigi" component="rigi-page" componentProps={{ rigiLang: this._lang }} />}
                  </Fragment>
                  :
                  <Fragment>
                <stencil-route url={`/`} component="app-home" exact={true} componentProps={{ _homelang: this._lang, _route: this._route }} />
                <stencil-route url={`/data-collection`} component="data-collection" componentProps={{ _lang: this._lang, _route: this._route }} />
                <stencil-route url={`/data-processing`} component="data-processing" componentProps={{ _procLang: this._lang, _route: this._route }} />
                <stencil-route url={`/data-applications`} component="data-applications" componentProps={{ applicLang: this._lang, _route: this._route }} />
                <stencil-route url={`/tools`} component="tools-4i" componentProps={{ toolsLang: this._lang }} />
                <stencil-route url={`/use-cases`} component="use-cases" componentProps={{ casesLang: this._lang }} />
                <stencil-route url={`/contact-us`} component="contact-us" componentProps={{ contactLang: this._lang }} />
                  </Fragment>
                  }
                {/* 
                EN SETTINGS
                */}

                {/*  */}

              </stencil-route-switch>
            </stencil-router>
          </main>
          <language-picker _pickerlang={this._lang}></language-picker>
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
