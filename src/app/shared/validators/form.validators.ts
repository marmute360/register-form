import { AbstractControl, ValidationErrors,  } from '@angular/forms';

export class FormValidator {
  public static bornDate = (control: AbstractControl): { [key: string]: boolean } | null =>
  {
    if (control.value && control.value.length === 10) {
      const dates = control.value.split('/');
      const day = Number(dates[0]);
      const month = Number(dates[1]);
      const year = Number(dates[2]);
      const today = new Date();
      const borndate = new Date(`${year}-${month}-${day}`).setUTCHours(0,0,0,0)
      const currentUtc = today.setUTCHours(0,0,0,0)
      const currentYear = today.getFullYear();

      if (borndate > currentUtc) {
        return { borndateValid: false };

      }

      if (day < 1 || day > 31) {
        return { borndateValid: false };
      }

      if (month < 1 || month > 12) {
        return { borndateValid: false };
      }

      if (year < 1900 || year > currentYear) {
        return { borndateValid: false };
      }
    }
    return null;
  }


    static cpfValid = (control: AbstractControl): { [key: string]: boolean } | null => {

        if (control.value) {
        const strCPF = control.value.replace(/\./g, '').replace(/-/g, '');
        let sum;
        let sub;
        sum = 0;
        if (strCPF === '00000000000') {
            return { cpfInvalid: true };
        }

        for (let i = 1; i <= 9; i += 1) sum += parseInt(strCPF.substring(i - 1, i), 10) * (11 - i);
        sub = (sum * 10) % 11;

        if (sub === 10 || sub === 11) sub = 0;
        if (sub !== parseInt(strCPF.substring(9, 10), 10)) {
            return { cpfInvalid: true };
        }

        sum = 0;
        for (let i = 1; i <= 10; i += 1) sum += parseInt(strCPF.substring(i - 1, i), 10) * (12 - i);
        sub = (sum * 10) % 11;

        if (sub === 10 || sub === 11) sub = 0;
        if (sub !== parseInt(strCPF.substring(10, 11), 10)) {
            return { cpfInvalid: true };
        }

        return null
        }
        return null
    };

    static cellValid = (control: AbstractControl): { [key: string]: boolean } | null => {
        if (typeof control.value === 'string'&& control?.value?.length > 11 && control?.value?.length < 14) {
        return {cellInvalid: true};
        }
        return null
    };

    static salaryValid = (control: AbstractControl): {[key:string]: boolean} | null => {
        const salary = parseFloat(control.value.replace('R$', '').replace('.', '').replace(',', '.'));
        return salary > 0 ? null : { invalidSalary: true };
    }
}
