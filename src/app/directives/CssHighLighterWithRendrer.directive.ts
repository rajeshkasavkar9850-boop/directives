import { Directive, ElementRef, HostBinding, HostListener, OnInit, Renderer2 } from "@angular/core";


@Directive({
    selector : '[advanceCss]'
})


export class CssHighLighterWithRendrerDirective implements OnInit{
      
    // ======= value Binding for property ===== //
    // @HostBinding('innerHTML') innerHTML : string = 'I Love Angular'

    @HostBinding('style.backgroundColor')bgColor :string = 'red'
    @HostBinding('style.transition') transition = '0.5s ease';

    constructor(
        private _eleRef : ElementRef,
        private _rendrer : Renderer2
    ) {}

    ngOnInit(): void {
        // this._rendrer.setStyle(this._eleRef.nativeElement, 'background-color','blueviolet')
        //  this._rendrer.setStyle(this._eleRef.nativeElement, 'color','#fff')

        // === Class Used ====//

        // this._rendrer.addClass(this._eleRef.nativeElement,'alert')
        // this._rendrer.addClass(this._eleRef.nativeElement,'alert-info')
    }

    @HostListener('mouseover')
    onMouseOver(){
    //  this._rendrer.setStyle(this._eleRef.nativeElement, 'background-color','blueviolet')
    //  this._rendrer.setStyle(this._eleRef.nativeElement, 'color','#fff')
    //  this._rendrer.setStyle(this._eleRef.nativeElement, 'padding','15px')
    
    this.bgColor = 'blueviolet'
    }

    @HostListener('mouseout')
    onMouseOut(){
    //   this._rendrer.setStyle(this._eleRef.nativeElement, 'background-color','transparent')
    //  this._rendrer.setStyle(this._eleRef.nativeElement, 'color','#050202')
      
    this.bgColor = 'transparent'
    }
    
}

