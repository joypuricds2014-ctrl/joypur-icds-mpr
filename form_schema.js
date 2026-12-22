const FORM_SECTIONS = [
  {
    "title": "Section 1",
    "fields": [
      {
        "colIndex": 6,
        "colLetter": "G",
        "id": "col_G",
        "label": "MOBILE NUMBER",
        "type": "tel",
        "options": null
      },
      {
        "colIndex": 7,
        "colLetter": "H",
        "id": "col_H",
        "label": "কেন্দ্রের  বিল্ডিঙের ধরণ (Own / School / Community Building)",
        "type": "select",
        "options": [
          "Own",
          "School",
          "Community Building"
        ]
      },
      {
        "colIndex": 8,
        "colLetter": "I",
        "id": "col_I",
        "label": "কেন্দ্রে জলের ব্যবস্থা (Yes / No )",
        "type": "select",
        "options": [
          "Yes",
          "No"
        ]
      },
      {
        "colIndex": 9,
        "colLetter": "J",
        "id": "col_J",
        "label": "কেন্দ্রে জলের ব্যবস্থা (Type )",
        "type": "text",
        "options": null
      },
      {
        "colIndex": 10,
        "colLetter": "K",
        "id": "col_K",
        "label": "টয়লেট  ( Yes / No )",
        "type": "select",
        "options": [
          "Yes",
          "No"
        ]
      },
      {
        "colIndex": 11,
        "colLetter": "L",
        "id": "col_L",
        "label": "টয়লেট  ( Funtional  / Not functional )",
        "type": "select",
        "options": [
          "Functional",
          "Not functional"
        ]
      },
      {
        "colIndex": 12,
        "colLetter": "M",
        "id": "col_M",
        "label": "কেন্দ্রে  রান্না ঘর  (KITCHEN) (Yes / No)",
        "type": "select",
        "options": [
          "Yes",
          "No"
        ]
      },
      {
        "colIndex": 13,
        "colLetter": "N",
        "id": "col_N",
        "label": "স্টোর রুম (STORE ROOM) (Yes / No)",
        "type": "select",
        "options": [
          "Yes",
          "No"
        ]
      },
      {
        "colIndex": 14,
        "colLetter": "O",
        "id": "col_O",
        "label": "কেন্দ্রটি যেখানে আছে সেখানে কোন জাতি বেশি আছে  (Gen / ST / SC / OBC )",
        "type": "select",
        "options": [
          "Gen",
          "ST",
          "SC",
          "OBC",
          "Minority"
        ]
      }
    ]
  },
  {
    "title": "Section 2 (Poshan Bens)",
    "fields": [
      {
        "colIndex": 15,
        "colLetter": "P",
        "id": "col_P",
        "label": "কেন্দ্রে মোট শূন্য থেকে  ছয় মাস পর্যন্ত বালক এর সংখ্যা কত",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 16,
        "colLetter": "Q",
        "id": "col_Q",
        "label": "কেন্দ্রে মোট  শূন্য থেকে ছয় মাস পর্যন্ত বালিকার সংখ্যা কত",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 17,
        "colLetter": "R",
        "id": "col_R",
        "label": "কেন্দ্রে মোট (৬ মাস থেকে ১ বছর ) বালক এর সংখ্যা কত",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 18,
        "colLetter": "S",
        "id": "col_S",
        "label": "কেন্দ্রে মোট (৬ মাস থেকে ১ বছর ) বালিকার সংখ্যা কত",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 19,
        "colLetter": "T",
        "id": "col_T",
        "label": "কেন্দ্রে মোট (১ বছর থেকে ২ বছর ) বালক এর সংখ্যা কত",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 20,
        "colLetter": "U",
        "id": "col_U",
        "label": "কেন্দ্রে মোট (১ বছর থেকে ২ বছর ) বালিকার সংখ্যা কত",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 21,
        "colLetter": "V",
        "id": "col_V",
        "label": "কেন্দ্রে মোট (২ বছর থেকে ৩ বছর ) বালক এর সংখ্যা কত",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 22,
        "colLetter": "W",
        "id": "col_W",
        "label": "কেন্দ্রে মোট (২ বছর থেকে ৩ বছর ) বালিকার সংখ্যা কত",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 23,
        "colLetter": "X",
        "id": "col_X",
        "label": "কেন্দ্রে মোট (৩  বছর থেকে  ৫     বছর) বালক এর সংখ্যা কত",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 24,
        "colLetter": "Y",
        "id": "col_Y",
        "label": "কেন্দ্রে মোট (৩  বছর থেকে  ৫     বছর ) বালিকার সংখ্যা কত",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 25,
        "colLetter": "Z",
        "id": "col_Z",
        "label": "কেন্দ্রে মোট (৫ বছর থেকে ৬  বছর ) বালক এর সংখ্যা কত",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 26,
        "colLetter": "AA",
        "id": "col_AA",
        "label": "কেন্দ্রে মোট (৫ বছর থেকে ৬  বছর )  বালিকার    সংখ্যা কত",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 27,
        "colLetter": "AB",
        "id": "col_AB",
        "label": "** এই মাসে গর্ভবতী  মা এর সংখ্যা ( গর্ভবতী )",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 28,
        "colLetter": "AC",
        "id": "col_AC",
        "label": "** এই মাসে প্রসূতি  মা এর সংখ্যা ( প্রসূতি )",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 29,
        "colLetter": "AD",
        "id": "col_AD",
        "label": "*এই মাসে মোট কয়টি শিশু জন্ম গ্রহণ করেছে",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 30,
        "colLetter": "AE",
        "id": "col_AE",
        "label": "*এই মাসে মোট কয়টি শিশু মারা গেছে",
        "type": "number",
        "options": null
      }
    ]
  },
  {
    "title": "Section 3 (0 to 6 m child weighing)",
    "fields": [
      {
        "colIndex": 31,
        "colLetter": "AF",
        "id": "col_AF",
        "label": "1.  শুন্য  মাস   থেকে  ৬ মাস পর্যন্ত মোট শিশুর সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 32,
        "colLetter": "AG",
        "id": "col_AG",
        "label": "শুন্য  মাস   থেকে  ৬ মাস  শিশুর ওজন করেছি",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 33,
        "colLetter": "AH",
        "id": "col_AH",
        "label": "শুন্য  মাস    থেকে  ৬ মাস সাধারণ (সবুজ )শিশুর সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 34,
        "colLetter": "AI",
        "id": "col_AI",
        "label": "শুন্য  মাস    থেকে  ৬ মাস  (হলুদ ) MU শিশুর সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 35,
        "colLetter": "AJ",
        "id": "col_AJ",
        "label": "শুন্য  থেকে  ৬ মাস  অপুষ্ট (লাল ) SU শিশুর সংখ্যা\n( Poshan wise)",
        "type": "number",
        "options": null
      }
    ]
  },
  {
    "title": "Section 4 ( 6 m to 1y child weighing)",
    "fields": [
      {
        "colIndex": 36,
        "colLetter": "AK",
        "id": "col_AK",
        "label": "2.  ৬  মাস থেকে ১ বছর পর্যন্ত মোট শিশুর সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 37,
        "colLetter": "AL",
        "id": "col_AL",
        "label": "৬ মাস থেকে ১ বছর  শিশুর ওজন করেছি",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 38,
        "colLetter": "AM",
        "id": "col_AM",
        "label": "৬ মাস থেকে ১ বছর  সাধারণ ( সবুজ ) শিশুর সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 39,
        "colLetter": "AN",
        "id": "col_AN",
        "label": "৬ মাস থেকে ১ বছর  ( হলুদ ) MU শিশুর সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 40,
        "colLetter": "AO",
        "id": "col_AO",
        "label": "৬ মাস থেকে ১ বছর   অপুষ্ট (লাল ) SU শিশুর সংখ্যা\n(Poshan Wise )",
        "type": "number",
        "options": null
      }
    ]
  },
  {
    "title": "Section 5 ( 1y to 2y child weighing)",
    "fields": [
      {
        "colIndex": 41,
        "colLetter": "AP",
        "id": "col_AP",
        "label": "3.  ১ বছর থেকে ২ বছর পর্যন্ত মোট শিশুর সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 42,
        "colLetter": "AQ",
        "id": "col_AQ",
        "label": "১ বছর থেকে ২ বছর  শিশুর ওজন করেছি",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 43,
        "colLetter": "AR",
        "id": "col_AR",
        "label": "১ বছর থেকে ২ বছর  সাধারণ ( সবুজ ) শিশুর সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 44,
        "colLetter": "AS",
        "id": "col_AS",
        "label": "১ বছর থেকে ২ বছর   ( হলুদ ) MU শিশুর সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 45,
        "colLetter": "AT",
        "id": "col_AT",
        "label": "১ বছর থেকে ২ বছর  অপুষ্ট (লাল ) SU শিশুর সংখ্যা\n(Poshan Wise)",
        "type": "number",
        "options": null
      }
    ]
  },
  {
    "title": "Section 6 ( 2y to 3y child weighing)",
    "fields": [
      {
        "colIndex": 46,
        "colLetter": "AU",
        "id": "col_AU",
        "label": "4.  ২ বছর থেকে ৩ বছর পর্যন্ত মোট শিশুর সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 47,
        "colLetter": "AV",
        "id": "col_AV",
        "label": "২ বছর থেকে ৩ বছর  শিশুর ওজন করেছি",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 48,
        "colLetter": "AW",
        "id": "col_AW",
        "label": "২ বছর থেকে ৩ বছর  সাধারণ ( সবুজ )  শিশুর সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 49,
        "colLetter": "AX",
        "id": "col_AX",
        "label": "২ বছর থেকে ৩ বছর ( হলুদ ) MU শিশুর সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 50,
        "colLetter": "AY",
        "id": "col_AY",
        "label": "২ বছর থেকে ৩ বছর  অপুষ্ট  (লাল  ) SU শিশুর সংখ্যা \n(Poshan Wise)",
        "type": "number",
        "options": null
      }
    ]
  },
  {
    "title": "Section 7 (  3y to 5y child weighing)",
    "fields": [
      {
        "colIndex": 51,
        "colLetter": "AZ",
        "id": "col_AZ",
        "label": "5.  ৩ বছর থেকে ৫ বছর পর্যন্ত মোট শিশুর সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 52,
        "colLetter": "BA",
        "id": "col_BA",
        "label": "৩ বছর থেকে ৫ বছর  শিশুর ওজন করেছি",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 53,
        "colLetter": "BB",
        "id": "col_BB",
        "label": "৩ বছর থেকে ৫ বছর  সাধারণ ( সবুজ ) শিশুর সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 54,
        "colLetter": "BC",
        "id": "col_BC",
        "label": "৩ বছর থেকে ৫ বছর  ( হলুদ ) MU শিশুর সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 55,
        "colLetter": "BD",
        "id": "col_BD",
        "label": "৩ বছর থেকে ৫ বছর   অপুষ্ট (লাল ) SU শিশুর সংখ্যা \n(Poshan Wise)",
        "type": "number",
        "options": null
      }
    ]
  },
  {
    "title": "Section 8 (5y to 6y child weighing)",
    "fields": [
      {
        "colIndex": 56,
        "colLetter": "BE",
        "id": "col_BE",
        "label": "6. এই মাসে ৫  থেকে ৬ বছর পর্যন্ত মোট শিশুর সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 57,
        "colLetter": "BF",
        "id": "col_BF",
        "label": "এই মাসে ৫ বছর থেকে ৬ বছর শিশুর ওজন করেছি",
        "type": "number",
        "options": null
      }
    ]
  },
  {
    "title": "Section 9 Total bens",
    "fields": [
      {
        "colIndex": 58,
        "colLetter": "BG",
        "id": "col_BG",
        "label": "গর্ভবতী মহিলার সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 59,
        "colLetter": "BH",
        "id": "col_BH",
        "label": "প্রসূতি মায়ের সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 60,
        "colLetter": "BI",
        "id": "col_BI",
        "label": "শূন্য  মাস  থেকে ছয় মাস পর্যন্ত শিশুর সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 61,
        "colLetter": "BJ",
        "id": "col_BJ",
        "label": "ছয় মাস থেকে তিন  বছর পর্যন্ত শিশুর সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 62,
        "colLetter": "BK",
        "id": "col_BK",
        "label": "তিন  বছর থেকে ছয় বছর পর্যন্ত শিশুর সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 63,
        "colLetter": "BL",
        "id": "col_BL",
        "label": "লাল শিশুর সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 64,
        "colLetter": "BM",
        "id": "col_BM",
        "label": "হলুদ শিশুর সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 65,
        "colLetter": "BN",
        "id": "col_BN",
        "label": "SAM শিশুর সংখ্যা (Poshan tracker)",
        "type": "number",
        "options": null
      }
    ]
  },
  {
    "title": "Section 10 Format II (HCM & Morning Snacks Poshan wise )",
    "fields": [
      {
        "colIndex": 66,
        "colLetter": "BO",
        "id": "col_BO",
        "label": "কেন্দ্রে এই মাসে কত দিন রান্না হয়েছে  ?",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 67,
        "colLetter": "BP",
        "id": "col_BP",
        "label": "৬ মাস থেকে ৩ বছর  শিশুর মধ্যে কত গুলি শিশু খাবার পেয়েছে",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 68,
        "colLetter": "BQ",
        "id": "col_BQ",
        "label": "৩ বছর থেকে ৬ বছর শিশুর মধ্যে কত গুলি শিশু খাবার পেয়েছে",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 69,
        "colLetter": "BR",
        "id": "col_BR",
        "label": "কত জন গর্ভবতী মা খাবার  পেয়েছে",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 70,
        "colLetter": "BS",
        "id": "col_BS",
        "label": "কত জন  প্রসূতি   মা খাবার পেয়েছে",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 71,
        "colLetter": "BT",
        "id": "col_BT",
        "label": "ফর্ম -4 ও সবজি ,জ্বালানি  বিলে একই সংখ্যা রেখেছেন ? \n\nসংখ্যা না মিললে বিল রিজেক্ট করা হবে",
        "type": "select",
        "options": [
          "Yes",
          "No"
        ]
      }
    ]
  },
  {
    "title": "Section 11 ECCE",
    "fields": [
      {
        "colIndex": 72,
        "colLetter": "BU",
        "id": "col_BU",
        "label": "ECCE পাঠ্যক্রমের হ্যান্ডবুক (II এবং III)-এ উল্লিখিত রুটিন  অনুসরণ করে মাসিক ECCE দিবস ক্রিয়াকলাপগুলি পালন করা হয়",
        "type": "select",
        "options": [
          "Yes",
          "No"
        ]
      },
      {
        "colIndex": 73,
        "colLetter": "BV",
        "id": "col_BV",
        "label": "এই মাসের  MPR অনুযায়ী  AWC-তে মোট PSE  (প্রি- স্কুল)  (3 থেকে 6 বছর)    মেয়ের  সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 74,
        "colLetter": "BW",
        "id": "col_BW",
        "label": "এই মাসের  MPR অনুযায়ী  AWC-তে মোট PSE  (প্রি- স্কুল)   (3 থেকে 6 বছর)  ছেলের    সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 75,
        "colLetter": "BX",
        "id": "col_BX",
        "label": "ECCE  দিবসে   উপস্থিত  মোট  পিতামাতা/ অভিভাবকের   সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 76,
        "colLetter": "BY",
        "id": "col_BY",
        "label": "ECCE  দিবসে  উপস্থিত ICDS কর্মকর্তাদের সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 77,
        "colLetter": "BZ",
        "id": "col_BZ",
        "label": "ECCE  দিবসে   সংশ্লিষ্ট AWW দ্বারা  ECCE   ক্রিয়াকলাপ বোঝানো / করানো হয়েছে (  অ্যাক্টিভিটি প্যাকেজ প্রাপ্ত ) মোট অভিভাবকদের সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 78,
        "colLetter": "CA",
        "id": "col_CA",
        "label": "কত জন শিশু  (মেয়ে) ECCE অনুশীলন করেছে যা গত মাসে তাদের AWW দ্বারা সেখানো হয়েছিল",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 79,
        "colLetter": "CB",
        "id": "col_CB",
        "label": "কত জন শিশু  ( ছেলে  ) ECCE অনুশীলন করেছে যা গত মাসে তাদের AWW দ্বারা সেখানো হয়েছিল",
        "type": "number",
        "options": null
      }
    ]
  },
  {
    "title": "Section 12 Supusti Diwas / Annaprashan Siwas",
    "fields": [
      {
        "colIndex": 80,
        "colLetter": "CC",
        "id": "col_CC",
        "label": "সুপুষ্টি দিবস পালন করা হয়েছিল ? (Yes/No)",
        "type": "select",
        "options": [
          "Yes",
          "No"
        ]
      },
      {
        "colIndex": 81,
        "colLetter": "CD",
        "id": "col_CD",
        "label": "সুপুষ্টি দিবস  দিনে  গর্ভবতী মহিলা, প্রসূতি মা, কিশোরী মেয়ে এবং অন্যান্য মহিলার মোট সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 82,
        "colLetter": "CE",
        "id": "col_CE",
        "label": "সুপুষ্টি দিবস  দিনে   মোট   গর্ভবতী মহিলা উপস্থিত ছিল",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 83,
        "colLetter": "CF",
        "id": "col_CF",
        "label": "সুপুষ্টি দিবস  দিনে   মোট   প্রসূতি মা উপস্থিত ছিল",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 84,
        "colLetter": "CG",
        "id": "col_CG",
        "label": "সুপুষ্টি দিবস  দিনে   মোট   কিশোরী মেয়ে উপস্থিত ছিল",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 85,
        "colLetter": "CH",
        "id": "col_CH",
        "label": "সুপুষ্টি দিবস  দিনে  মোট    অন্যান্য মহিলার উপস্থিত ছিল",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 86,
        "colLetter": "CI",
        "id": "col_CI",
        "label": "এই মাসে অন্নপ্রাসন দিবস পালন করা হয়েছিল ? (Yes/No)",
        "type": "select",
        "options": [
          "Yes",
          "No"
        ]
      },
      {
        "colIndex": 87,
        "colLetter": "CJ",
        "id": "col_CJ",
        "label": "অন্নপ্রাসন  দিবসে ৬ মাসের উপরে উপস্থিত মোট শিশুর সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 88,
        "colLetter": "CK",
        "id": "col_CK",
        "label": "মোট কত গুলি  ৬ মাস থেকে ৭ মাস শিশু উপস্থিত ছিল",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 89,
        "colLetter": "CL",
        "id": "col_CL",
        "label": "মোট কত গুলি   ৭   মাস থেকে ৮ মাস শিশু উপস্থিত ছিল",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 90,
        "colLetter": "CM",
        "id": "col_CM",
        "label": "মোট কত গুলি    ৮     মাস থেকে ৯ মাস শিশু উপস্থিত ছিল",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 91,
        "colLetter": "CN",
        "id": "col_CN",
        "label": "মোট কত গুলি ৯ মাসের উপরে   শিশু  উপস্থিত ছিল",
        "type": "number",
        "options": null
      }
    ]
  },
  {
    "title": "Section 13 SC/ST/OBC/Minority",
    "fields": [
      {
        "colIndex": 92,
        "colLetter": "CO",
        "id": "col_CO",
        "label": "মোট ৬ মাস থেকে ৩ বছর  SC  শিশু  সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 93,
        "colLetter": "CP",
        "id": "col_CP",
        "label": "মোট ৬ মাস থেকে ৩ বছর ST  শিশু  সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 94,
        "colLetter": "CQ",
        "id": "col_CQ",
        "label": "মোট ৬ মাস থেকে ৩ বছর OBC  শিশু  সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 95,
        "colLetter": "CR",
        "id": "col_CR",
        "label": "মোট ৬ মাস থেকে ৩ বছর Minority  শিশু  সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 96,
        "colLetter": "CS",
        "id": "col_CS",
        "label": "মোট ৩ বছর থেকে ৬ বছর  SC শিশু  সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 97,
        "colLetter": "CT",
        "id": "col_CT",
        "label": "মোট ৩ বছর থেকে ৬ বছর ST  শিশু  সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 98,
        "colLetter": "CU",
        "id": "col_CU",
        "label": "মোট ৩ বছর থেকে ৬ বছর OBC  শিশু  সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 99,
        "colLetter": "CV",
        "id": "col_CV",
        "label": "মোট ৩ বছর থেকে ৬ বছর MINORITY  শিশু  সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 100,
        "colLetter": "CW",
        "id": "col_CW",
        "label": "মোট SC গর্ভবতী   সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 101,
        "colLetter": "CX",
        "id": "col_CX",
        "label": "মোট ST গর্ভবতী   সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 102,
        "colLetter": "CY",
        "id": "col_CY",
        "label": "মোট OBC গর্ভবতী    সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 103,
        "colLetter": "CZ",
        "id": "col_CZ",
        "label": "মোট  MINORITY   গর্ভবতী   সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 104,
        "colLetter": "DA",
        "id": "col_DA",
        "label": "মোট SC প্রসূতি   সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 105,
        "colLetter": "DB",
        "id": "col_DB",
        "label": "মোট ST প্রসূতি    সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 106,
        "colLetter": "DC",
        "id": "col_DC",
        "label": "মোট OBC প্রসূতি   সংখ্যা",
        "type": "number",
        "options": null
      },
      {
        "colIndex": 107,
        "colLetter": "DD",
        "id": "col_DD",
        "label": "মোট  MINORITY    প্রসূতি  সংখ্যা",
        "type": "number",
        "options": null
      }
    ]
  }
];
const ALL_HEADERS = [
  "AWC CODE",
  "Sector",
  "AWW",
  "Present Charge",
  "AWC Name",
  "AWC 11 DIGIT",
  "MOBILE NUMBER",
  "কেন্দ্রের  বিল্ডিঙের ধরণ (Own / School / Community Building)",
  "কেন্দ্রে জলের ব্যবস্থা (Yes / No )",
  "কেন্দ্রে জলের ব্যবস্থা (Type )",
  "টয়লেট  ( Yes / No )",
  "টয়লেট  ( Funtional  / Not functional )",
  "কেন্দ্রে  রান্না ঘর  (KITCHEN) (Yes / No)",
  "স্টোর রুম (STORE ROOM) (Yes / No)",
  "কেন্দ্রটি যেখানে আছে সেখানে কোন জাতি বেশি আছে  (Gen / ST / SC / OBC )",
  "কেন্দ্রে মোট শূন্য থেকে  ছয় মাস পর্যন্ত বালক এর সংখ্যা কত",
  "কেন্দ্রে মোট  শূন্য থেকে ছয় মাস পর্যন্ত বালিকার সংখ্যা কত",
  "কেন্দ্রে মোট (৬ মাস থেকে ১ বছর ) বালক এর সংখ্যা কত",
  "কেন্দ্রে মোট (৬ মাস থেকে ১ বছর ) বালিকার সংখ্যা কত",
  "কেন্দ্রে মোট (১ বছর থেকে ২ বছর ) বালক এর সংখ্যা কত",
  "কেন্দ্রে মোট (১ বছর থেকে ২ বছর ) বালিকার সংখ্যা কত",
  "কেন্দ্রে মোট (২ বছর থেকে ৩ বছর ) বালক এর সংখ্যা কত",
  "কেন্দ্রে মোট (২ বছর থেকে ৩ বছর ) বালিকার সংখ্যা কত",
  "কেন্দ্রে মোট (৩  বছর থেকে  ৫     বছর) বালক এর সংখ্যা কত",
  "কেন্দ্রে মোট (৩  বছর থেকে  ৫     বছর ) বালিকার সংখ্যা কত",
  "কেন্দ্রে মোট (৫ বছর থেকে ৬  বছর ) বালক এর সংখ্যা কত",
  "কেন্দ্রে মোট (৫ বছর থেকে ৬  বছর )  বালিকার    সংখ্যা কত",
  "** এই মাসে গর্ভবতী  মা এর সংখ্যা ( গর্ভবতী )",
  "** এই মাসে প্রসূতি  মা এর সংখ্যা ( প্রসূতি )",
  "*এই মাসে মোট কয়টি শিশু জন্ম গ্রহণ করেছে",
  "*এই মাসে মোট কয়টি শিশু মারা গেছে",
  "1.  শুন্য  মাস   থেকে  ৬ মাস পর্যন্ত মোট শিশুর সংখ্যা",
  "শুন্য  মাস   থেকে  ৬ মাস  শিশুর ওজন করেছি",
  "শুন্য  মাস    থেকে  ৬ মাস সাধারণ (সবুজ )শিশুর সংখ্যা",
  "শুন্য  মাস    থেকে  ৬ মাস  (হলুদ ) MU শিশুর সংখ্যা",
  "শুন্য  থেকে  ৬ মাস  অপুষ্ট (লাল ) SU শিশুর সংখ্যা\n( Poshan wise)",
  "2.  ৬  মাস থেকে ১ বছর পর্যন্ত মোট শিশুর সংখ্যা",
  "৬ মাস থেকে ১ বছর  শিশুর ওজন করেছি",
  "৬ মাস থেকে ১ বছর  সাধারণ ( সবুজ ) শিশুর সংখ্যা",
  "৬ মাস থেকে ১ বছর  ( হলুদ ) MU শিশুর সংখ্যা",
  "৬ মাস থেকে ১ বছর   অপুষ্ট (লাল ) SU শিশুর সংখ্যা\n(Poshan Wise )",
  "3.  ১ বছর থেকে ২ বছর পর্যন্ত মোট শিশুর সংখ্যা",
  "১ বছর থেকে ২ বছর  শিশুর ওজন করেছি",
  "১ বছর থেকে ২ বছর  সাধারণ ( সবুজ ) শিশুর সংখ্যা",
  "১ বছর থেকে ২ বছর   ( হলুদ ) MU শিশুর সংখ্যা",
  "১ বছর থেকে ২ বছর  অপুষ্ট (লাল ) SU শিশুর সংখ্যা\n(Poshan Wise)",
  "4.  ২ বছর থেকে ৩ বছর পর্যন্ত মোট শিশুর সংখ্যা",
  "২ বছর থেকে ৩ বছর  শিশুর ওজন করেছি",
  "২ বছর থেকে ৩ বছর  সাধারণ ( সবুজ )  শিশুর সংখ্যা",
  "২ বছর থেকে ৩ বছর ( হলুদ ) MU শিশুর সংখ্যা",
  "২ বছর থেকে ৩ বছর  অপুষ্ট  (লাল  ) SU শিশুর সংখ্যা \n(Poshan Wise)",
  "5.  ৩ বছর থেকে ৫ বছর পর্যন্ত মোট শিশুর সংখ্যা",
  "৩ বছর থেকে ৫ বছর  শিশুর ওজন করেছি",
  "৩ বছর থেকে ৫ বছর  সাধারণ ( সবুজ ) শিশুর সংখ্যা",
  "৩ বছর থেকে ৫ বছর  ( হলুদ ) MU শিশুর সংখ্যা",
  "৩ বছর থেকে ৫ বছর   অপুষ্ট (লাল ) SU শিশুর সংখ্যা \n(Poshan Wise)",
  "6. এই মাসে ৫  থেকে ৬ বছর পর্যন্ত মোট শিশুর সংখ্যা",
  "এই মাসে ৫ বছর থেকে ৬ বছর শিশুর ওজন করেছি",
  "গর্ভবতী মহিলার সংখ্যা",
  "প্রসূতি মায়ের সংখ্যা",
  "শূন্য  মাস  থেকে ছয় মাস পর্যন্ত শিশুর সংখ্যা",
  "ছয় মাস থেকে তিন  বছর পর্যন্ত শিশুর সংখ্যা",
  "তিন  বছর থেকে ছয় বছর পর্যন্ত শিশুর সংখ্যা",
  "লাল শিশুর সংখ্যা",
  "হলুদ শিশুর সংখ্যা",
  "SAM শিশুর সংখ্যা (Poshan tracker)",
  "কেন্দ্রে এই মাসে কত দিন রান্না হয়েছে  ?",
  "৬ মাস থেকে ৩ বছর  শিশুর মধ্যে কত গুলি শিশু খাবার পেয়েছে",
  "৩ বছর থেকে ৬ বছর শিশুর মধ্যে কত গুলি শিশু খাবার পেয়েছে",
  "কত জন গর্ভবতী মা খাবার  পেয়েছে",
  "কত জন  প্রসূতি   মা খাবার পেয়েছে",
  "ফর্ম -4 ও সবজি ,জ্বালানি  বিলে একই সংখ্যা রেখেছেন ? \n\nসংখ্যা না মিললে বিল রিজেক্ট করা হবে",
  "ECCE পাঠ্যক্রমের হ্যান্ডবুক (II এবং III)-এ উল্লিখিত রুটিন  অনুসরণ করে মাসিক ECCE দিবস ক্রিয়াকলাপগুলি পালন করা হয়",
  "এই মাসের  MPR অনুযায়ী  AWC-তে মোট PSE  (প্রি- স্কুল)  (3 থেকে 6 বছর)    মেয়ের  সংখ্যা",
  "এই মাসের  MPR অনুযায়ী  AWC-তে মোট PSE  (প্রি- স্কুল)   (3 থেকে 6 বছর)  ছেলের    সংখ্যা",
  "ECCE  দিবসে   উপস্থিত  মোট  পিতামাতা/ অভিভাবকের   সংখ্যা",
  "ECCE  দিবসে  উপস্থিত ICDS কর্মকর্তাদের সংখ্যা",
  "ECCE  দিবসে   সংশ্লিষ্ট AWW দ্বারা  ECCE   ক্রিয়াকলাপ বোঝানো / করানো হয়েছে (  অ্যাক্টিভিটি প্যাকেজ প্রাপ্ত ) মোট অভিভাবকদের সংখ্যা",
  "কত জন শিশু  (মেয়ে) ECCE অনুশীলন করেছে যা গত মাসে তাদের AWW দ্বারা সেখানো হয়েছিল",
  "কত জন শিশু  ( ছেলে  ) ECCE অনুশীলন করেছে যা গত মাসে তাদের AWW দ্বারা সেখানো হয়েছিল",
  "সুপুষ্টি দিবস পালন করা হয়েছিল ? (Yes/No)",
  "সুপুষ্টি দিবস  দিনে  গর্ভবতী মহিলা, প্রসূতি মা, কিশোরী মেয়ে এবং অন্যান্য মহিলার মোট সংখ্যা",
  "সুপুষ্টি দিবস  দিনে   মোট   গর্ভবতী মহিলা উপস্থিত ছিল",
  "সুপুষ্টি দিবস  দিনে   মোট   প্রসূতি মা উপস্থিত ছিল",
  "সুপুষ্টি দিবস  দিনে   মোট   কিশোরী মেয়ে উপস্থিত ছিল",
  "সুপুষ্টি দিবস  দিনে  মোট    অন্যান্য মহিলার উপস্থিত ছিল",
  "এই মাসে অন্নপ্রাসন দিবস পালন করা হয়েছিল ? (Yes/No)",
  "অন্নপ্রাসন  দিবসে ৬ মাসের উপরে উপস্থিত মোট শিশুর সংখ্যা",
  "মোট কত গুলি  ৬ মাস থেকে ৭ মাস শিশু উপস্থিত ছিল",
  "মোট কত গুলি   ৭   মাস থেকে ৮ মাস শিশু উপস্থিত ছিল",
  "মোট কত গুলি    ৮     মাস থেকে ৯ মাস শিশু উপস্থিত ছিল",
  "মোট কত গুলি ৯ মাসের উপরে   শিশু  উপস্থিত ছিল",
  "মোট ৬ মাস থেকে ৩ বছর  SC  শিশু  সংখ্যা",
  "মোট ৬ মাস থেকে ৩ বছর ST  শিশু  সংখ্যা",
  "মোট ৬ মাস থেকে ৩ বছর OBC  শিশু  সংখ্যা",
  "মোট ৬ মাস থেকে ৩ বছর Minority  শিশু  সংখ্যা",
  "মোট ৩ বছর থেকে ৬ বছর  SC শিশু  সংখ্যা",
  "মোট ৩ বছর থেকে ৬ বছর ST  শিশু  সংখ্যা",
  "মোট ৩ বছর থেকে ৬ বছর OBC  শিশু  সংখ্যা",
  "মোট ৩ বছর থেকে ৬ বছর MINORITY  শিশু  সংখ্যা",
  "মোট SC গর্ভবতী   সংখ্যা",
  "মোট ST গর্ভবতী   সংখ্যা",
  "মোট OBC গর্ভবতী    সংখ্যা",
  "মোট  MINORITY   গর্ভবতী   সংখ্যা",
  "মোট SC প্রসূতি   সংখ্যা",
  "মোট ST প্রসূতি    সংখ্যা",
  "মোট OBC প্রসূতি   সংখ্যা",
  "মোট  MINORITY    প্রসূতি  সংখ্যা"
];
