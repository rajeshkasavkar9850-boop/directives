import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appCreditCard]'
})
export class CreditCardDirective {

  constructor() { }


  @HostListener('input', ['$event'])

  validateCreditCard(eve : Event){
    let inputControl = eve.target as HTMLInputElement;

    let val = inputControl.value.replace(/\D/g, '');
   
   if(val.length > 16){
    val = val.substring(0,16)
   }
   console.log(val)

   inputControl.value = val

   let formattedVal = val.match(/.{1,4}/g)?.join(' ') || '';

    inputControl.value = formattedVal;
  }
}
