import { Component, h, Prop, Event, EventEmitter, Element } from '@stencil/core';

@Component({
  tag: 'modal-component',
  styleUrl: 'modal-component.css',
  // shadow: true,
})
export class ModalComponent {
  @Element() element;

  @Prop({ mutable: true, reflect: true }) public visible: boolean;
  @Prop() modallang: string = "en" || "es";
  @Prop() content: any;
  @Event({
    eventName: 'modalOpen',
    composed: true,
    cancelable: true,
    bubbles: true,
  }) modalOpen: EventEmitter<boolean>;
  modalOpenHandler(todo: boolean) {
    this.modalOpen.emit(todo);
  }

  componentWillLoad() {
    const f = (e) => {
      if (e.key === 'Escape') {
        document.removeEventListener('keydown', f);
        this.handleCancelClick()
      }
    }
    document.addEventListener('keydown', f);
    this.modalOpenHandler(true);
  }

  private handleCancelClick = () => {
    // document.removeEventListener('keydown',this.onKeyDown);
    this.visible = false; this.modalOpenHandler(false);
    // this.cancel.emit();
  };


  render() {
    return (
      <div class={{ "wrapper": true, "visible": this.visible }}>

        <div  onClick={this.handleCancelClick}  class="exit-icon-container"><img onClick={this.handleCancelClick} class="exit-icon" src="/assets/icons/SVG/Icono-Exit.svg" /></div>

        <div class="modal-item-container">
          <div onClick={() => this.handleCancelClick}></div>
          <this.content modal_item={true} _lang={this.modallang}></this.content>
        </div>
      </div>
    );
  }

}
