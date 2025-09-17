import { Component, h, Prop } from '@stencil/core';

@Component({
  tag: 'app-redirect',
  styleUrl: 'app-redirect.css',
  // shadow: true,
})
export class AppRedirect {
  @Prop() redLang : string = "en" || "es";

  render() {
    return (
     <stencil-router-redirect url={`/${this.redLang}/`} />
    );
  }

}
