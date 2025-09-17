import { Component, Host, h, Prop, Fragment } from '@stencil/core';

@Component({
  tag: 'oeeasy-root',
  styleUrl: 'oeeasy-root.css',
  // shadow: true,
})
export class OeeasyRoot {
  /*
  EN SETTINGS
  */
  @Prop() _lang: string = "en";
  @Prop() _route: string = "/";

  /*
ES SETTINGS
*/
  // @Prop() _lang: string = "es";
  // _route: string = "/es/";

  render() {
    return (
      <Host>
        <div id="container" class="container">
          <oeeasy-header _headerlang={this._lang}></oeeasy-header>
          <main style={{ overflowX: 'hidden', position: 'relative' }}>
            <stencil-router>
              <stencil-route-switch scrollTopOffset={1}>
                {/*
                ES SETTINGS
                 */}

                {
                  this._lang !== "en" ?
                    <Fragment>
                      <stencil-route url={`/${this._lang}/oeeasy`} component="oeeasy-home" exact={true} componentProps={{ oeeasy_lang: this._lang, _route: this._route }} />
                      <stencil-route url={`/${this._lang}/oeeasy/how-it-works`} component="oeeasy-how-it-works" exact={true} componentProps={{ howitworks_lang: this._lang, _route: this._route }} />
                      <stencil-route url={`/${this._lang}/oeeasy/case-study`} component="oeeasy-case-study" exact={true} componentProps={{ casestudy_lang: this._lang, _route: this._route }} />
                      <stencil-route url={`/${this._lang}/oeeasy/`} component="oeeasy-home" exact={true} componentProps={{ oeeasy_lang: this._lang, _route: this._route }} />
                      <stencil-route url={`/${this._lang}/oeeasy/how-it-works/`} component="oeeasy-how-it-works" exact={true} componentProps={{ howitworks_lang: this._lang, _route: this._route }} />
                      <stencil-route url={`/${this._lang}/oeeasy/case-study/`} component="oeeasy-case-study" exact={true} componentProps={{ casestudy_lang: this._lang, _route: this._route }} />
                    </Fragment>
                    :
                    <Fragment>
                      <stencil-route url={`/oeeasy`} component="oeeasy-home" exact={true} componentProps={{ oeeasy_lang: this._lang, _route: this._route }} />
                      <stencil-route url={`/oeeasy/how-it-works`} component="oeeasy-how-it-works" exact={true} componentProps={{ howitworks_lang: this._lang, _route: this._route }} />
                      <stencil-route url={`/oeeasy/case-study`} component="oeeasy-case-study" exact={true} componentProps={{ casestudy_lang: this._lang, _route: this._route }} />
                      <stencil-route url={`/oeeasy/`} component="oeeasy-home" exact={true} componentProps={{ oeeasy_lang: this._lang, _route: this._route }} />
                      <stencil-route url={`/oeeasy/how-it-works/`} component="oeeasy-how-it-works" exact={true} componentProps={{ howitworks_lang: this._lang, _route: this._route }} />
                      <stencil-route url={`/oeeasy/case-study/`} component="oeeasy-case-study" exact={true} componentProps={{ casestudy_lang: this._lang, _route: this._route }} />
                    </Fragment>
                }



                {/*
                EN SETTINGS
                */}
                {/* 
                 */}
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
