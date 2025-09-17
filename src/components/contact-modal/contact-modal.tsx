import { Component, h, Prop, Element, Event, EventEmitter, Watch } from '@stencil/core';
declare const hbspt;
@Component({
  tag: 'contact-modal',
  styleUrl: 'contact-modal.css',
  //shadow: true,
})
export class ContactModal {
  @Element() element;

  @Prop({ mutable: true, reflect: true }) public visible: boolean;
  @Prop() language: string;
  @Event({
    eventName: 'modalOpen',
    composed: true,
    cancelable: true,
    bubbles: true,
  }) modalOpen: EventEmitter<boolean>;
  modalOpenHandler(todo: boolean) {
    this.modalOpen.emit(todo);
  }

  @Watch('visible')
  visibilitChanged() {
    this.modalOpenHandler(this.visible);
  }

  componentWillLoad() {
    const f = (e) => {
      if (e.key === 'Escape') {
        document.removeEventListener('keydown', f);
        this.handleCancelClick()
      }
    }
    document.addEventListener('keydown', f);
    // this.modalOpenHandler(true);
  }

  private handleCancelClick = () => {
    // document.removeEventListener('keydown',this.onKeyDown);
    this.visible = false;
    // this.modalOpenHandler(false);
    // this.cancel.emit();
  };

  componentDidLoad() {
    const screenWidth = screen.width;
    const timer = screenWidth > 480 ? 3500 : 5500
    setTimeout(() => {
      this.createForm()
    }, timer);
  }
  getFormId() {
    switch (this.language) {
      case "es":
        return "24e3a690-06b6-41d6-a8ed-c35b925acc42";
      case "pt":
        return "7eb1dce7-343f-4e50-abb8-4d7bbda438e3";
      default:
        return "a492c5c6-1dd4-48f5-b645-0474c8929a14";
    }
  }
  createForm() {
    const container = document.querySelector('.formcontainer');

    const formId = this.getFormId();
    if (container) {
      hbspt.forms.create({
        region: "na1",
        portalId: "20553898",
        formId: formId,
        target: ".formcontainer"
      });
    } else {
      setTimeout(() => {
        this.createForm();
      }, 500);
    }
  }

  render() {
    return (
      <div class={{ "wrapper": true, "visible": this.visible }}>

        <div onClick={this.handleCancelClick} class="exit-icon-container"><img onClick={this.handleCancelClick} class="exit-icon" src="/assets/icons/SVG/Icono-Exit.svg" /></div>

        <div class="modal-item-container">
          <div onClick={() => this.handleCancelClick}></div>
          <div style={{ backgroundColor: 'white', minWidth: '60vw', maxWidth: '95vw', padding: '3rem' }} class="formcontainer">

          </div>
        </div>
      </div>
    );
  }

}