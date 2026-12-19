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

  get dattaJayantiHistory(): string {
    return this.languageService.currentLanguage === 'en'
      ? 'Sri Prabhudas Maharaj (Srivaru) initiated the celebration of Datta Jayanti at this sacred place. Spiritual observances and special rituals were also conducted during the holy month of Shravan. Before his arrival, the village was known as Nawabpet. With his arrival, devotion and a spirit of servitude towards the Divine spread throughout the village, transforming it into the sacred abode of Lord Prabhudas.'
      : this.languageService.currentLanguage === 'hi'
        ? 'श्री प्रभुदास महाराज (श्रीवारु) ने इस पवित्र स्थान पर दत्त जयंती उत्सव का आयोजन शुरू किया। श्रावण मास में आध्यात्मिक अनुष्ठान और विशेष पूजाएँ भी आयोजित की जाती थीं। उनके आगमन से पहले गाँव का नाम नवाबपेट था। उनके आगमन के बाद गाँव में ईश्वर के प्रति भक्ति और सेवा भाव का विस्तार हुआ और यह प्रभुदास महाराज की पवित्र धाम बन गया।'
        : 'శ్రీవారు (ప్రభుదాసు మహారాజ్) ఇక్కడ దత్తజయంతి ఉత్సవం ను నిర్వహించడం ప్రారంభించారు. శ్రావణమాస దీక్షలు నిర్వహించేవారు. శ్రీవారి ఆగమనమునకు పూర్వము ఇది నవాబుపేట, వీరు వచ్చిన తర్వాత శ్రీవారికి ప్రభువుల పట్లగల దాస్యభావము ఈ గ్రామములో ప్రసరించుటచేత ఇది ప్రభుదాసుల వారి ప్రభునగరం అయ్యెను.';
  }

  get presentGuidance(): string {
    return this.languageService.currentLanguage === 'en'
      ? 'Even today, the traditions established by Sri Prabhudas Maharaj continue through daily pujas, religious festivals and weekly bhajans, under the divine guidance of Sri Bala Marthanda Maharaj.'
      : this.languageService.currentLanguage === 'hi'
        ? 'आज भी श्री प्रभुदास महाराज द्वारा स्थापित परंपराएँ श्री बाल मार्तंड महाराज के दिव्य मार्गदर्शन में प्रतिदिन पूजा, धार्मिक उत्सव और साप्ताहिक भजन के रूप में निरंतर चल रही हैं।'
        : 'శ్రీ ప్రభుదాసుల వారి తర్వాత ప్రస్తుతం ఇక్కడ పూజలు, ఉత్సవాలు మరియు సప్తవార భజన, మొదలగునవి శ్రీ బాల మార్తాండ మహారాజ్ గారి దివ్య మార్గదర్శనం లో జరుగుచున్నవి.';
  }

  get bhajanTradition(): string {
    return this.languageService.currentLanguage === 'en'
      ? 'A large number of devotees participate in these devotional activities and immerse themselves in singing bhajans. Although the bhajans are sung in Marathi, devotees of all ages and linguistic backgrounds participate with equal devotion and enthusiasm.\n\nThe major festivals celebrated here with great devotion and grandeur include Venkamma Devi Aaradhana, Manohar Manik Prabhu Aaradhana, Dindi Utsavam, Manasapooja, Manik Prabhu Jayanti and Datta Jayanti.'
      : this.languageService.currentLanguage === 'hi'
        ? 'यहाँ बड़ी संख्या में भक्त इस भक्ति गतिविधियों में भाग लेते हैं और भजन गायन में तन-मन से लीन रहते हैं। भजन मराठी भाषा में गाए जाते हैं, फिर भी सभी आयु और भाषाई पृष्ठभूमि के भक्त समान भक्ति और उत्साह से भाग लेते हैं।\n\nवेङ्कम्मा देवी आराधना, मनोहर माणिक प्रभु आराधना, डिंडी उत्सव, मानस पूजा, माणिक प्रभु जयंती और दत्त जयंती जैसे प्रमुख उत्सव यहाँ अत्यंत भक्ति और वैभव के साथ मनाए जाते हैं।'
        : 'ఇక్కడ అధిక సంఖ్య లో భక్తులు పాల్గొని భజనలు చేస్తారు. భజనలు మరాఠీ భాషలో ఉంటాయి కాని ప్రతిఒక్కరు వయస్సుతో సంబంధం లేకుండా, భాషతో సంబంధం లేకుండా అందరూ వాటిలో లీనమై ఆలపిస్తారు. ఇక్కడ జరిగే అన్నీ ఉత్సవములు వ్యంకమ్మ దేవి ఆరాధన, మనోహర్ మాణిక్ ప్రభు ఆరాధన, దిండి ఉత్సవం, మానసపూజ, మాణిక్ ప్రభు జయంతి, దత్త జయంతి ఉత్సవాలు చాలా వైభవంగా జరుగుతాయి.';
  }

  get nearbyTemples(): string {
    return this.languageService.currentLanguage === 'en'
      ? 'The Hanuman Temple and Markandeya Temple are also situated near the Sri Manik Prabhu Temple, adding to the spiritual significance of this sacred place.'
      : this.languageService.currentLanguage === 'hi'
        ? 'श्री माणिक प्रभु मंदिर के निकट हनुमान मंदिर और मार्कण्डेय मंदिर भी स्थित हैं, जिससे इस पवित्र स्थान का आध्यात्मिक महत्व और बढ़ जाता है।'
        : 'శ్రీ మాణిక్ ప్రభు మందిరం పరిసర ప్రాంతం లోనే హనుమాన్ మందిరం, మార్కండేయ మందిరములు కూడా ఉన్నవి.';
  }
}
