import { Directive, ElementRef, OnInit } from "@angular/core";

@Directive({
    selector: '[basicCss]'
})
export class CssHighLighterDirective implements OnInit {
    constructor(
        private _eleRef : ElementRef
            
        
    ){
       
    }
    ngOnInit(): void {
        console.log(this._eleRef.nativeElement,' Directive CssHighLighter')
        this._eleRef.nativeElement.style.backgroundColor = 'orange'
         this._eleRef.nativeElement.style.color = 'black'
          this._eleRef.nativeElement.style.padding = '15px'
    }

}