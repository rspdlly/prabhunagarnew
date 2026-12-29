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

  get locationTitle(): string {
    return this.languageService.currentLanguage === 'en'
      ? 'Sri Manik Prabhu Temple, Prabhunagar'
      : this.languageService.currentLanguage === 'hi'
        ? 'श्री माणिक प्रभु मंदिर, प्रभुनगर'
        : 'శ్రీ మాణిక్ ప్రభు మందిరం, ప్రభునగర్';
  }

  get locationVillage(): string {
    return this.languageService.currentLanguage === 'en'
      ? 'Prabhunagar (Nawabpet)'
      : this.languageService.currentLanguage === 'hi'
        ? 'प्रभुनगर (नवाबपेट)'
        : 'ప్రభునగర్ (నవాబ్‌పేట్)';
  }

  get locationDistrict(): string {
    return this.languageService.currentLanguage === 'en'
      ? 'Vikarabad District'
      : this.languageService.currentLanguage === 'hi'
        ? 'विकाराबाद जिला'
        : 'వికారాబాద్ జిల్లా';
  }

  get locationState(): string {
    return this.languageService.currentLanguage === 'en'
      ? 'Telangana'
      : this.languageService.currentLanguage === 'hi'
        ? 'तेलंगाना'
        : 'తెలంగాణ';
  }

  get locationMapTitle(): string {
    return this.languageService.currentLanguage === 'en'
      ? 'Map of Sri Manik Prabhu Temple, Prabhunagar'
      : this.languageService.currentLanguage === 'hi'
        ? 'श्री माणिक प्रभु मंदिर, प्रभुनगर का मानचित्र'
        : 'శ్రీ మాణిక్ ప్రభు మందిరం, ప్రభునగర్ మ్యాప్';
  }

  get openInMapsLabel(): string {
    return this.languageService.currentLanguage === 'en'
      ? 'Open in Google Maps'
      : this.languageService.currentLanguage === 'hi'
        ? 'Google Maps में खोलें'
        : 'Google Mapsలో తెరవండి';
  }

  get introductionTitle(): string {
    return this.languageService.currentLanguage === 'en'
      ? 'Sri Manik Prabhu Temple – Prabhunagar (Nawabpet)'
      : this.languageService.currentLanguage === 'hi'
        ? 'श्री माणिक प्रभु मंदिर — प्रभुनगर (नवाबपेट)'
        : 'శ్రీ మాణిక్ ప్రభు మందిరం — ప్రభునగర్ (నవాబ్‌పేట్)';
  }

  get introductionLocation(): string {
    return this.languageService.currentLanguage === 'en'
      ? 'Prabhunagar, located in Vikarabad District, is approximately 12 km from Vikarabad. Daily poojas, Aartis, weekly Bhajans, and various religious festivals, including Sri Datta Jayanti, are celebrated here continuously with great devotion and reverence.'
      : this.languageService.currentLanguage === 'hi'
        ? 'विकाराबाद जिले में स्थित प्रभुनगर, विकाराबाद शहर से लगभग 12 कि.मी. की दूरी पर स्थित है। यहाँ प्रतिदिन पूजा-अर्चना, आरती, साप्ताहिक भजन तथा श्री दत्त जयंती जैसे विभिन्न उत्सव भक्तिभाव और श्रद्धा के साथ निरंतर आयोजित किए जाते हैं।'
        : 'వికారాబాద్ జిల్లాలోని ప్రభునగర్, వికారాబాద్ నగరం నుండి సుమారు 12 కి.మీ దూరంలో ఉంది. ఇక్కడ ప్రతి రోజూ పూజలు, హారతులు, సప్తవార భజనలు, శ్రీ దత్త జయంతి వంటి వివిధ ఉత్సవాలు భక్తి శ్రద్ధలతో నిరాటంకంగా నిర్వహించబడుతున్నవి.';
  }

  get introductionBlessing(): string {
    return this.languageService.currentLanguage === 'en'
      ? 'Sri Prabhudas (Appa Saheb) Maharaj was blessed with the abundant and divine grace of Sri Martanda Manik Prabhu Maharaj. Likewise, the residents of Prabhunagar have been fortunate to receive the affectionate blessings and grace of Sri Prabhudas Maharaj.'
      : this.languageService.currentLanguage === 'hi'
        ? 'श्री प्रभुदास (अप्पा साहेब) महाराज, श्री मार्तंड माणिक प्रभु महाराज की पूर्ण कृपा के पात्र थे। इसी प्रकार, प्रभुनगर के सभी निवासी श्री प्रभुदास महाराज के वात्सल्यपूर्ण कृपा-प्रसाद के पात्र हैं।'
        : 'శ్రీ ప్రభుదాసు (అప్పా సాహెబ్) మహారాజ్ వారు శ్రీ మార్తాండ మాణిక్ ప్రభు మహారాజ్ యొక్క పరిపూర్ణ కృపాపాత్రులు. అలాగే, ప్రభునగర్ వాసులంతా శ్రీ ప్రభుదాసు మహారాజ్ వారి వాత్సల్య కృపా ప్రసాద పాత్రులు.';
  }

  get dattaJayantiHistory(): string {
    return this.languageService.currentLanguage === 'en'
      ? 'Sri Prabhudas Maharaj (Srivaru) initiated the celebration of Datta Jayanti at this sacred place. Spiritual observances and special rituals were also conducted during the holy month of Shravan. Before his arrival, the village was known as Nawabpet. With his arrival, devotion and a spirit of servitude towards the Divine spread throughout the village, transforming it into the sacred abode of Lord Prabhudas.'
      : this.languageService.currentLanguage === 'hi'
        ? 'श्री प्रभुदास महाराज ने यहाँ दत्त जयंती उत्सव मनाना प्रारंभ किया। वे श्रावण मास में विशेष धार्मिक व्रत एवं दीक्षा का आयोजन भी करते थे। श्री प्रभुदास महाराज के आगमन से पहले इस गाँव को नवाबपेट के नाम से जाना जाता था। उनके आगमन के पश्चात, प्रभुओं के प्रति उनके दास्यभाव एवं भक्ति का प्रभाव इस गाँव में फैल गया। इसी कारण यह स्थान प्रभुदास महाराज का प्रभुनगर कहलाने लगा।'
        : 'శ్రీవారు (ప్రభుదాసు మహారాజ్) ఇక్కడ దత్తజయంతి ఉత్సవం ను నిర్వహించడం ప్రారంభించారు. శ్రావణమాస దీక్షలు నిర్వహించేవారు. శ్రీవారి ఆగమనమునకు పూర్వము ఇది నవాబుపేట, వీరు వచ్చిన తర్వాత శ్రీవారికి ప్రభువుల పట్లగల దాస్యభావము ఈ గ్రామములో ప్రసరించుటచేత ఇది ప్రభుదాసుల వారి ప్రభునగరం అయ్యెను.';
  }

  get presentGuidance(): string {
    return this.languageService.currentLanguage === 'en'
      ? 'Even today, the traditions established by Sri Prabhudas Maharaj continue through daily pujas, religious festivals and weekly bhajans, under the divine guidance of Sri Bala Marthanda Maharaj.'
      : this.languageService.currentLanguage === 'hi'
        ? 'श्री प्रभुदास महाराज के बाद, वर्तमान में यहाँ होने वाली पूजा-अर्चना, उत्सव एवं साप्ताहिक भजन आदि श्री बाल मार्तंड महाराज के दिव्य मार्गदर्शन में संपन्न हो रहे हैं।'
        : 'శ్రీ ప్రభుదాసుల వారి తర్వాత ప్రస్తుతం ఇక్కడ పూజలు, ఉత్సవాలు మరియు సప్తవార భజన, మొదలగునవి శ్రీ బాల మార్తాండ మహారాజ్ గారి దివ్య మార్గదర్శనం లో జరుగుచున్నవి.';
  }

  get bhajanTradition(): string {
    return this.languageService.currentLanguage === 'en'
      ? 'A large number of devotees participate in these devotional activities and immerse themselves in singing bhajans. Although the bhajans are sung in Marathi, devotees of all ages and linguistic backgrounds participate with equal devotion and enthusiasm.\n\nThe major festivals celebrated here with great devotion and grandeur include Venkamma Devi Aaradhana, Manohar Manik Prabhu Aaradhana, Dindi Utsavam, Manasapooja, Manik Prabhu Jayanti and Datta Jayanti.'
      : this.languageService.currentLanguage === 'hi'
        ? 'यहाँ बड़ी संख्या में भक्तजन एकत्रित होकर भजन-कीर्तन करते हैं। भजन मराठी भाषा में होते हैं, लेकिन आयु और भाषा के भेदभाव के बिना सभी भक्त उनमें पूरी श्रद्धा और भक्ति के साथ लीन होकर गाते हैं।\n\nयहाँ आयोजित होने वाले सभी उत्सव, जैसे व्यंकम्मा देवी आराधना, मनोहर माणिक प्रभु आराधना, दिंडी उत्सव, मानस पूजा, माणिक प्रभु जयंती एवं दत्त जयंती उत्सव अत्यंत भव्य रूप से मनाए जाते हैं।'
        : 'ఇక్కడ అధిక సంఖ్య లో భక్తులు పాల్గొని భజనలు చేస్తారు. భజనలు మరాఠీ భాషలో ఉంటాయి కాని ప్రతిఒక్కరు వయస్సుతో సంబంధం లేకుండా, భాషతో సంబంధం లేకుండా అందరూ వాటిలో లీనమై ఆలపిస్తారు. ఇక్కడ జరిగే అన్నీ ఉత్సవములు వ్యంకమ్మ దేవి ఆరాధన, మనోహర్ మాణిక్ ప్రభు ఆరాధన, దిండి ఉత్సవం, మానసపూజ, మాణిక్ ప్రభు జయంతి, దత్త జయంతి ఉత్సవాలు చాలా వైభవంగా జరుగుతాయి.';
  }

  get nearbyTemples(): string {
    return this.languageService.currentLanguage === 'en'
      ? 'The Hanuman Temple and Markandeya Temple are also situated near the Sri Manik Prabhu Temple, adding to the spiritual significance of this sacred place.'
      : this.languageService.currentLanguage === 'hi'
        ? 'श्री माणिक प्रभु मंदिर के परिसर में ही हनुमान मंदिर और मार्कंडेय मंदिर भी स्थित हैं।'
        : 'శ్రీ మాణిక్ ప్రభు మందిరం పరిసర ప్రాంతం లోనే హనుమాన్ మందిరం, మార్కండేయ మందిరములు కూడా ఉన్నవి.';
  }
}
