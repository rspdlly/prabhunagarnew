import { Component } from '@angular/core';
import { LanguageService } from '../language.service';

@Component({
    selector: 'app-about',
    templateUrl: './about.component.html',
    styleUrls: ['./about.component.css'],
    standalone: false
})
export class AboutComponent {
  constructor(readonly languageService: LanguageService) {}

  get introductionTitle(): string {
    return this.languageService.currentLanguage === 'en'
      ? 'Sri Manik Prabhu Temple – Prabhunagar (Nawabpet)'
      : this.languageService.currentLanguage === 'hi'
        ? 'श्री माणिक प्रभु मंदिर – प्रभुनगर (नवाबपेट)'
        : 'శ్రీ మాణిక్ ప్రభు మందిరం — ప్రభునగర్ (నవాబ్‌పేట్)';
  }

  get introductionLocation(): string {
    return this.languageService.currentLanguage === 'en'
      ? 'Prabhunagar, located in Vikarabad District, is approximately 12 km from Vikarabad. Daily poojas, Aartis, weekly Bhajans, and various religious festivals, including Sri Datta Jayanti, are celebrated here continuously with great devotion and reverence.'
      : this.languageService.currentLanguage === 'hi'
        ? 'विकराबाद जिले में स्थित प्रभुनगर, विकराबाद नगर से लगभग 12 किलोमीटर दूर है। यहाँ प्रतिदिन पूजा, आरती, साप्ताहिक भजन तथा श्री दत्त जयंती सहित विविध धार्मिक उत्सव भक्ति और श्रद्धा के साथ निरंतर मनाए जाते हैं।'
        : 'వికారాబాద్ జిల్లాలోని ప్రభునగర్, వికారాబాద్ నగరం నుండి సుమారు 12 కి.మీ దూరంలో ఉంది. ఇక్కడ ప్రతి రోజూ పూజలు, హారతులు, సప్తవార భజనలు, శ్రీ దత్త జయంతి వంటి వివిధ ఉత్సవాలు భక్తి శ్రద్ధలతో నిరాటంకంగా నిర్వహించబడుతున్నవి.';
  }

  get introductionBlessing(): string {
    return this.languageService.currentLanguage === 'en'
      ? 'Sri Prabhudas (Appa Saheb) Maharaj was blessed with the abundant and divine grace of Sri Martanda Manik Prabhu Maharaj. Likewise, the residents of Prabhunagar have been fortunate to receive the affectionate blessings and grace of Sri Prabhudas Maharaj.'
      : this.languageService.currentLanguage === 'hi'
        ? 'श्री प्रभुदास (अप्पा साहेब) महाराज श्री मार्तंड माणिक प्रभु महाराज की प्रचुर और दिव्य कृपा से अनुगृहीत थे। इसी प्रकार प्रभुनगर के निवासियों को श्री प्रभुदास महाराज का स्नेहमय आशीर्वाद और कृपा प्राप्त हुई।'
        : 'శ్రీ ప్రభుదాసు (అప్పా సాహెబ్) మహారాజ్ వారు శ్రీ మార్తాండ మాణిక్ ప్రభు మహారాజ్ యొక్క పరిపూర్ణ కృపాపాత్రులు. అలాగే, ప్రభునగర్ వాసులంతా శ్రీ ప్రభుదాసు మహారాజ్ వారి వాత్సల్య కృపా ప్రసాద పాత్రులు.';
  }
}
