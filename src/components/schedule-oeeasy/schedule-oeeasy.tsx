import { Component, h, Prop, State } from '@stencil/core';

@Component({
  tag: 'schedule-oeeasy',
  styleUrl: 'schedule-oeeasy.css',
  // shadow: true,
})
export class ScheduleDemo {
  @Prop() _lang: string = "en" || "es";

  @Prop() modal_item: boolean;
  @Prop({ mutable: true }) main_title: string;

  @State() formstatus: string;

  private screen: string;
  // private formstatus: string = "";
  componentWillLoad() {
    this.screen = window.location.pathname;
    // console.log("SCREEN", this.screen)
    this._lang == "en" ? this.main_title = "SCHEDULE A DEMO" : this.main_title = "AGENDE SU DEMO"

  }

  componentDidLoad() {
    this.screen = window.location.pathname;
  }

  private demodictionary = {
    en: {
      title1: "WELCOME TO INDUSTRY 4.0",
      subtitle: "LEARN MORE ABOUT OEEASY",
      subject: "Subject",
      name: "Name",
      company: "Company",
      message: "Message",
      send: "Send"
    },
    es: {
      title1: "CONTACTE A NUESTROS EXPERTOS 4i PARA",
      subtitle: "CONOCER MÁS SOBRE OEEASY",
      subject: "ASUNTO",
      name: "NOMBRE",
      company: "EMPRESA",
      message: "SU MENSAJE",
      send: "ENVIAR"
    },
    pt: {
      title1: "CONTACTE A NUESTROS EXPERTOS 4i PARA",
      subtitle: "CONOCER MÁS SOBRE OEEASY",
      subject: "ASUNTO",
      name: "NOMBRE",
      company: "EMPRESA",
      message: "SU MENSAJE",
      send: "ENVIAR"
    }
  }

  handleSubmit(event) {
    event.preventDefault();
    var data = new FormData(event.target);
    let form = event.target;



    fetch("https://formspree.io/f/xqkweobk", {
      method: "POST",
      body: data,
      headers: {
        'Accept': 'application/json'
      }
    }).then(response => {
      if (response.status == 200) {
        console.log("Thanks for your submission!");
        // this.formstatus = "Thanks for your submission!"
        this.demodictionary[this._lang].send = "Thanks for your submission!";
        // form.reset()
        form.reset();
      } else {

      }
    }).catch(error => {
      this.formstatus = "Oops! There was a problem submitting your form"
      console.log("Oops! There was a problem submitting your form", error)
    });

  }

  handleChange(event) {
    if (this.screen == undefined || this.screen == null) {
      this.screen = window.location.pathname;
    }
    if (event.target.validity.typeMismatch) {
      console.log('this element is not valid')
    }
  }


  render() {
    return (
      // <Host>
      <div class={{ "schedule-container": true, "modal-item": this.modal_item }}>
        <div class="grid-12-schedule">
          <div class="logo-4i">
            <img loading="lazy" style={{ width: '100%' }} src="/assets/Logos/4i-platform-logo-2.png" alt="4iplatform.com" />
          </div>
          <div class="schedule-title">
            <h3>
              {this.demodictionary[this._lang].title1}
            </h3>
            <h4>
              {this.demodictionary[this._lang].subtitle}
            </h4>
          </div>
          <div class="schedule-form-container">
            <form class="schedule-form" autocomplete="off" onSubmit={(e) => this.handleSubmit(e)}>
              <div style={{ display: 'none' }}>
                <input type="text" name="screen" value={this.screen} />
              </div>
              <div style={{ gridArea: 'mail' }}>
                <label>
                  Email:
                </label>
                <br />
                {/* <input type="email" value={this.email} name="email" onInput={(e) => this.handleChange(e)} /> */}
                <input type="email" name="email" required onInput={(e) => this.handleChange(e)} />
              </div>
              <div style={{ gridArea: 'subject' }}>
                <label>
                  {this.demodictionary[this._lang].subject}:
                </label>
                <br />
                <input type="text" onInput={(e) => this.handleChange(e)} />
              </div>
              <div style={{ gridArea: 'name' }}>
                <label>
                  {this.demodictionary[this._lang].name}:
                </label>
                <br />
                <input type="text" name="name" required onInput={(e) => this.handleChange(e)} />
              </div>
              <div style={{ gridArea: 'company' }}>
                <label>
                  {this.demodictionary[this._lang].company}:
                </label>
                <br />
                <input type="text" name="company" onInput={(e) => this.handleChange(e)} />
              </div>
              <div style={{ gridArea: 'message' }}>
                <label>
                  {this.demodictionary[this._lang].message}:
                </label>
                <br />
                <textarea name="message" onInput={(e) => this.handleChange(e)} />
              </div>

              <input style={{ gridArea: 'submit' }} type="submit" value={this.demodictionary[this._lang].send} />

            </form>
          </div>
        </div>

      </div>
      // <Host>
    );
  }

}
