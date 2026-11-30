/* 試作品の仮データ（場面の説明は記憶から書いた仮の文。予告編のどこに出るかは未確認）。場面と場所の対応・説明・出典は確認前のもの（実データは出典を1件ずつ確かめて作る） */
const PHOTOS = {
 "shinjuku_day": {
  "file": "img/shinjuku_day.jpg",
  "title": "Skyscrapers Nishi-Shinjuku - Shinjuku i-land",
  "creator": "",
  "license": "CC0 1.0",
  "source": "rawpixel",
  "page": "https://www.rawpixel.com/image/3338809/free-photo-image-aerial-view-apartment-building-architecture",
  "original": "https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA2L3drNjEzMTA3ODEtaW1hZ2Uta3A2ZGw0eXUuanBn.jpg"
 },
 "shinjuku_night": {
  "file": "img/shinjuku_night.jpg",
  "title": "Skyscrapers Nishi-Shinjuku night - Shinjuku",
  "creator": "",
  "license": "CC0 1.0",
  "source": "rawpixel",
  "page": "https://www.rawpixel.com/image/3338806/free-photo-image-aerial-view-architecture-asphalt",
  "original": "https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA2L3drNjEzMTA4NDYtaW1hZ2Uta3A2ZGxocDQuanBn.jpg"
 },
 "shinjuku_skyline": {
  "file": "img/shinjuku_skyline.jpg",
  "title": "Shinjuku",
  "creator": "Vitor Nisida",
  "license": "PDM 1.0",
  "source": "flickr",
  "page": "https://www.flickr.com/photos/24061144@N06/52740251941",
  "original": "https://live.staticflickr.com/65535/52740251941_07a956a45e_b.jpg"
 },
 "nact": {
  "file": "img/nact.jpg",
  "title": "Interior National Art Center, Tokyo",
  "creator": "",
  "license": "CC0 1.0",
  "source": "rawpixel",
  "page": "https://www.rawpixel.com/image/8717901/photo-image-public-domain-interior-glass",
  "original": "https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTExL2xyL3drMzg1MTgyNTYtaW1hZ2UuanBn.jpg"
 }
};
const HERO_PHOTO = "shinjuku_skyline";
const CHAPTERS = [
 {
  "id": "tokyo",
  "ja": "東京の日々",
  "en": "Days in Tokyo",
  "desc": {
   "ja": "入れ替わった二人が過ごす東京",
   "en": "Tokyo through two swapped lives"
  }
 },
 {
  "id": "search",
  "ja": "糸守を探して",
  "en": "Searching for Itomori",
  "desc": {
   "ja": "瀧が飛騨へ向かう旅",
   "en": "Taki's journey to Hida"
  }
 },
 {
  "id": "reunion",
  "ja": "そして、再会",
  "en": "And then, we meet",
  "desc": {
   "ja": "時を越えて",
   "en": "Across time"
  }
 }
];
const PLACES = [
 {
  "id": "nishishinjuku",
  "name": {
   "ja": "西新宿の高層ビル街",
   "en": "Nishi-Shinjuku skyscrapers"
  },
  "area": {
   "ja": "東京",
   "en": "Tokyo"
  },
  "address": {
   "ja": "東京都新宿区西新宿",
   "en": "Nishi-Shinjuku, Shinjuku, Tokyo"
  },
  "stand": {
   "ja": "都庁前の歩道（仮）",
   "en": "Sidewalk near the Metropolitan Government Building (sample)"
  },
  "lat": 35.6896,
  "lng": 139.6917,
  "cert": "press",
  "cautions": {
   "ja": [
    "歩道で立ち止まって通行をふさがないでください"
   ],
   "en": [
    "Do not stop and block the sidewalk"
   ]
  },
  "sources": [
   {
    "ja": "（仮）新聞記事",
    "en": "(sample) 新聞記事"
   },
   {
    "ja": "（仮）旅行雑誌の特集",
    "en": "(sample) 旅行雑誌の特集"
   }
  ]
 },
 {
  "id": "nact",
  "name": {
   "ja": "国立新美術館",
   "en": "The National Art Center, Tokyo"
  },
  "area": {
   "ja": "東京",
   "en": "Tokyo"
  },
  "address": {
   "ja": "東京都港区六本木",
   "en": "Roppongi, Minato, Tokyo"
  },
  "stand": {
   "ja": "館内の吹き抜け（仮）",
   "en": "Atrium inside the building (sample)"
  },
  "lat": 35.6653,
  "lng": 139.7263,
  "cert": "press",
  "cautions": {
   "ja": [
    "館内の決まりに従ってください。カフェでは他の客を撮らないでください"
   ],
   "en": [
    "Follow the museum's rules. Do not photograph other guests in the cafe"
   ]
  },
  "sources": [
   {
    "ja": "（仮）新聞記事",
    "en": "(sample) 新聞記事"
   }
  ]
 },
 {
  "id": "shinanomachi",
  "name": {
   "ja": "信濃町駅前の歩道橋",
   "en": "Footbridge at Shinanomachi Station"
  },
  "area": {
   "ja": "東京",
   "en": "Tokyo"
  },
  "address": {
   "ja": "東京都新宿区信濃町",
   "en": "Shinanomachi, Shinjuku, Tokyo"
  },
  "stand": {
   "ja": "歩道橋の上（仮）",
   "en": "On the footbridge (sample)"
  },
  "lat": 35.6801,
  "lng": 139.7203,
  "cert": "fan",
  "cautions": {
   "ja": [
    "駅の利用者の通行をふさがないでください",
    "線路や車道に出て撮らないでください"
   ],
   "en": [
    "Do not block other passengers",
    "Never step onto tracks or into traffic for a photo"
   ]
  },
  "sources": [
   {
    "ja": "（仮）ファンのブログA",
    "en": "(sample) ファンのブログA"
   },
   {
    "ja": "（仮）ファンのブログB",
    "en": "(sample) ファンのブログB"
   }
  ]
 },
 {
  "id": "suga",
  "name": {
   "ja": "須賀神社の階段（男坂）",
   "en": "Suga Shrine stairs (Otokozaka)"
  },
  "area": {
   "ja": "東京",
   "en": "Tokyo"
  },
  "address": {
   "ja": "東京都新宿区須賀町",
   "en": "Sugacho, Shinjuku, Tokyo"
  },
  "stand": {
   "ja": "階段の下から見上げる位置（仮）",
   "en": "At the bottom of the stairs, looking up (sample)"
  },
  "lat": 35.6863,
  "lng": 139.7221,
  "cert": "press",
  "cautions": {
   "ja": [
    "住宅地の中です。階段や道をふさいで撮らないでください",
    "早朝・夜は静かに。住民を撮らないでください",
    "神社の境内では神社の撮影の決まりに従ってください"
   ],
   "en": [
    "This is a residential area. Do not block the stairs or road while taking photos",
    "Keep quiet early in the morning and at night. Do not photograph residents",
    "Follow the shrine's rules on photography"
   ]
  },
  "sources": [
   {
    "ja": "（仮）新聞記事",
    "en": "(sample) 新聞記事"
   },
   {
    "ja": "（仮）区の観光ページ",
    "en": "(sample) 区の観光ページ"
   }
  ]
 },
 {
  "id": "hidafurukawa",
  "name": {
   "ja": "飛騨古川駅",
   "en": "Hida-Furukawa Station"
  },
  "area": {
   "ja": "飛騨",
   "en": "Hida"
  },
  "address": {
   "ja": "岐阜県飛騨市古川町",
   "en": "Furukawa, Hida, Gifu"
  },
  "stand": {
   "ja": "駅の北の跨線橋（仮）",
   "en": "Footbridge north of the station (sample)"
  },
  "lat": 36.238,
  "lng": 137.1867,
  "cert": "official",
  "cautions": {
   "ja": [
    "駅の利用者の通行をふさがないでください",
    "線路や車道に出て撮らないでください"
   ],
   "en": [
    "Do not block other passengers",
    "Never step onto tracks or into traffic for a photo"
   ]
  },
  "sources": [
   {
    "ja": "（仮）飛騨市の観光ページ",
    "en": "(sample) 飛騨市の観光ページ"
   }
  ]
 },
 {
  "id": "hidalib",
  "name": {
   "ja": "飛騨市図書館",
   "en": "Hida City Library"
  },
  "area": {
   "ja": "飛騨",
   "en": "Hida"
  },
  "address": {
   "ja": "岐阜県飛騨市古川町",
   "en": "Furukawa, Hida, Gifu"
  },
  "stand": {
   "ja": "館内（撮影は申し出が必要・仮）",
   "en": "Inside (ask before photographing, sample)"
  },
  "lat": 36.2366,
  "lng": 137.1889,
  "cert": "official",
  "cautions": {
   "ja": [
    "館内の撮影は受付で申し出てください（仮）",
    "利用者を撮らないでください"
   ],
   "en": [
    "Ask at the counter before taking photos inside (sample)",
    "Do not photograph other visitors"
   ]
  },
  "sources": [
   {
    "ja": "（仮）飛騨市の観光ページ",
    "en": "(sample) 飛騨市の観光ページ"
   }
  ]
 },
 {
  "id": "kehi",
  "name": {
   "ja": "気多若宮神社",
   "en": "Kehi Wakamiya Shrine"
  },
  "area": {
   "ja": "飛騨",
   "en": "Hida"
  },
  "address": {
   "ja": "岐阜県飛騨市古川町",
   "en": "Furukawa, Hida, Gifu"
  },
  "stand": {
   "ja": "参道の石段の下（仮）",
   "en": "Bottom of the stone steps (sample)"
  },
  "lat": 36.2412,
  "lng": 137.1793,
  "cert": "fan",
  "cautions": {
   "ja": [
    "神社の境内では神社の撮影の決まりに従ってください",
    "参拝の人を優先してください"
   ],
   "en": [
    "Follow the shrine's rules on photography",
    "Give way to worshippers"
   ]
  },
  "sources": [
   {
    "ja": "（仮）ファンのブログA",
    "en": "(sample) ファンのブログA"
   },
   {
    "ja": "（仮）ファンのブログB",
    "en": "(sample) ファンのブログB"
   }
  ]
 },
 {
  "id": "suwa",
  "name": {
   "ja": "諏訪湖",
   "en": "Lake Suwa"
  },
  "area": {
   "ja": "長野",
   "en": "Nagano"
  },
  "address": {
   "ja": "長野県諏訪市",
   "en": "Suwa, Nagano"
  },
  "stand": {
   "ja": "湖を見下ろす展望地（仮）",
   "en": "A lookout above the lake (sample)"
  },
  "lat": 36.048,
  "lng": 138.085,
  "cert": "fan",
  "cautions": {
   "ja": [
    "湖畔の私有地に入らないでください"
   ],
   "en": [
    "Do not enter private land along the shore"
   ]
  },
  "sources": [
   {
    "ja": "（仮）ファンのブログA",
    "en": "(sample) ファンのブログA"
   },
   {
    "ja": "（仮）ファンのブログB",
    "en": "(sample) ファンのブログB"
   }
  ]
 },
 {
  "id": "maedaminami",
  "name": {
   "ja": "前田南駅（秋田内陸線）",
   "en": "Maeda-Minami Station (Akita Nairiku Line)"
  },
  "area": {
   "ja": "秋田",
   "en": "Akita"
  },
  "address": {
   "ja": "秋田県北秋田市",
   "en": "Kitaakita, Akita"
  },
  "stand": {
   "ja": "ホームの外から、待合室と階段が見える所（仮）",
   "en": "Outside the platform, where the shelter and steps are visible (sample)"
  },
  "lat": 40.05063,
  "lng": 140.40254,
  "cert": "press",
  "cautions": {
   "ja": [
    "無人の駅です。線路に入らないでください",
    "列車の本数が少ないので、行く前に時刻表を確かめてください",
    "駅を使う人の邪魔にならないよう、ホームに長くとどまらないでください"
   ],
   "en": [
    "This is an unstaffed station. Never step onto the tracks",
    "Trains are infrequent. Check the timetable before you go",
    "Do not linger on the platform in the way of passengers"
   ]
  },
  "sources": [
   {
    "ja": "北秋田市「アニメ映画『君の名は。』の劇中に前田南駅？」（2016年。SNS で似ていると話題になったことの紹介）",
    "en": "Kitaakita City notice (2016), on the station's resemblance discussed on social media"
   }
  ]
 },
 {
  "id": "yotsuya",
  "name": {
   "ja": "四ツ谷駅（JR 中央・総武線）",
   "en": "Yotsuya Station (JR Chuo-Sobu Line)"
  },
  "area": {
   "ja": "東京",
   "en": "Tokyo"
  },
  "address": {
   "ja": "東京都新宿区四谷一丁目",
   "en": "Yotsuya 1-chome, Shinjuku, Tokyo"
  },
  "stand": {
   "ja": "駅の上の橋や外堀の土手から、ホームを見下ろす所（仮）",
   "en": "From a bridge or the moat embankment above, looking down on the platforms (sample)"
  },
  "lat": 35.6858,
  "lng": 139.7302,
  "cert": "fan",
  "cautions": {
   "ja": [
    "とても混む駅です。ホームで立ち止まって撮らないでください",
    "橋の上では歩く人の邪魔にならないようにしてください",
    "線路や柵の内側に入らないでください"
   ],
   "en": [
    "A very busy station. Do not stop on the platform to take photos",
    "Keep out of the way of pedestrians on the bridge",
    "Never go past the fences toward the tracks"
   ]
  },
  "sources": [
   {
    "ja": "近畿日本ツーリスト「君の名は。」特集（JR四ツ谷駅を東京の舞台の一つに挙げる） https://www.knt.co.jp/meito/sp/kiminonaha/",
    "en": "KNT (Kinki Nippon Tourist) Your Name. feature, listing JR Yotsuya Station as a Tokyo location https://www.knt.co.jp/meito/sp/kiminonaha/"
   },
   {
    "ja": "ブログ Welcome Tokyo!「君の名は。」の聖地巡礼東京編のまとめ その13「四ツ谷駅」（2018-05-16。本文は場面と今の写真の見比べだけ。同じ連載のその12「四谷の土手」も参考） https://welcometokyo.hatenablog.com/entry/2018/05/16/170000",
    "en": "Blog Welcome Tokyo!, Tokyo locations summary No.13 Yotsuya Station (2018-05-16; photo comparisons only; see also No.12 Yotsuya embankment) https://welcometokyo.hatenablog.com/entry/2018/05/16/170000"
   }
  ]
 },
 {
  "id": "roppongi",
  "name": {
   "ja": "六本木ヒルズ 東京シティビュー（展望台）",
   "en": "Tokyo City View, Roppongi Hills (observation deck)"
  },
  "area": {
   "ja": "東京",
   "en": "Tokyo"
  },
  "address": {
   "ja": "東京都港区六本木6-10-1 森タワー52階",
   "en": "52F Mori Tower, 6-10-1 Roppongi, Minato, Tokyo"
  },
  "stand": {
   "ja": "52階の屋内展望台の窓ぎわ、東京タワーの見える側（仮）",
   "en": "By the windows of the indoor deck on the 52nd floor, facing Tokyo Tower (sample)"
  },
  "lat": 35.66046,
  "lng": 139.72928,
  "cert": "press",
  "cautions": {
   "ja": [
    "有料の展望台です（料金・営業時間は公式サイトで確かめてください）",
    "イベントで入れる時間が変わることがあります",
    "窓ぎわを長く占めないでください"
   ],
   "en": [
    "A paid observation deck (check prices and hours on the official site)",
    "Hours may change for events",
    "Do not occupy the window for long"
   ]
  },
  "sources": [
   {
    "ja": "アニメイトタイムズ（デートの場所として、劇中と同じ所にスクリーンを置いた催しを報じる） https://www.animatetimes.com/news/details.php?id=1479864233",
    "en": "Animate Times, reporting an event held at the date spot shown in the film https://www.animatetimes.com/news/details.php?id=1479864233"
   },
   {
    "ja": "GetNavi（新海監督がデートの場所を六本木ヒルズにした理由を話す） https://getnavi.jp/entertainment/104066/",
    "en": "GetNavi interview with director Shinkai on choosing Roppongi Hills for the date https://getnavi.jp/entertainment/104066/"
   },
   {
    "ja": "ブログ Welcome Tokyo!「君の名は。」の聖地巡礼東京編のまとめ その11「六本木ヒルズ」（2018） https://welcometokyo.hatenablog.com/entry/2018/05/14/170000",
    "en": "Blog Welcome Tokyo!, Tokyo locations summary No.11 Roppongi Hills (2018) https://welcometokyo.hatenablog.com/entry/2018/05/14/170000"
   }
  ]
 },
 {
  "id": "tokyost",
  "name": {
   "ja": "東京駅（新幹線のりば）",
   "en": "Tokyo Station (Shinkansen platforms)"
  },
  "area": {
   "ja": "東京",
   "en": "Tokyo"
  },
  "address": {
   "ja": "東京都千代田区丸の内一丁目",
   "en": "Marunouchi 1-chome, Chiyoda, Tokyo"
  },
  "stand": {
   "ja": "改札の外からは、KITTE 丸の内の屋上庭園（6階）から駅とホームを見下ろせます（仮）",
   "en": "Outside the gates, the KITTE Marunouchi rooftop garden (6F) overlooks the station and platforms (sample)"
  },
  "lat": 35.67986,
  "lng": 139.76478,
  "cert": "fan",
  "cautions": {
   "ja": [
    "劇中の柱やホームは改札の中です。入るには切符が要ります",
    "とても混む駅です。通路で立ち止まって撮らないでください",
    "KITTE の屋上は天気や時間で閉まることがあります"
   ],
   "en": [
    "The pillars and platforms in the film are inside the ticket gates; you need a ticket",
    "A very busy station. Do not stop in passageways to take photos",
    "The KITTE rooftop may close depending on weather and time"
   ]
  },
  "sources": [
   {
    "ja": "ブログ 想景の地（東京駅） https://fujisyuu01.hatenablog.jp/entry/14999689",
    "en": "Blog Sokei no Chi (Tokyo Station) https://fujisyuu01.hatenablog.jp/entry/14999689"
   },
   {
    "ja": "聖地巡礼.com「君の名は。」 https://anime-pilgrimage.com/your-name/",
    "en": "anime-pilgrimage.com Your Name. https://anime-pilgrimage.com/your-name/"
   },
   {
    "ja": "ブログ Welcome Tokyo!「君の名は。」の聖地巡礼東京編のまとめ その2「東京駅」（2018） https://welcometokyo.hatenablog.com/entry/2018/04/26/230000",
    "en": "Blog Welcome Tokyo!, Tokyo locations summary No.2 Tokyo Station (2018) https://welcometokyo.hatenablog.com/entry/2018/04/26/230000"
   }
  ]
 },
 {
  "id": "omotesando",
  "name": {
   "ja": "表参道（けやき並木の通り）",
   "en": "Omotesando (the zelkova avenue)"
  },
  "area": {
   "ja": "東京",
   "en": "Tokyo"
  },
  "address": {
   "ja": "東京都渋谷区神宮前・港区北青山",
   "en": "Jingumae, Shibuya / Kita-Aoyama, Minato, Tokyo"
  },
  "stand": {
   "ja": "表参道駅の出口近くの、並木の歩道（仮。正確な交差点は確かめていません）",
   "en": "The tree-lined sidewalk near Omotesando Station exits (sample; exact crossing not confirmed)"
  },
  "lat": 35.66523,
  "lng": 139.71239,
  "cert": "fan",
  "cautions": {
   "ja": [
    "休日はとても混みます。歩道で立ち止まらないでください",
    "お店の中や店員さんを撮らないでください"
   ],
   "en": [
    "Very crowded on weekends. Do not stop on the sidewalk",
    "Do not photograph shop interiors or staff"
   ]
  },
  "sources": [
   {
    "ja": "聖地巡礼.com「君の名は。」 https://anime-pilgrimage.com/your-name/",
    "en": "anime-pilgrimage.com Your Name. https://anime-pilgrimage.com/your-name/"
   },
   {
    "ja": "ブログ 想景の地（表参道） https://fujisyuu01.hatenablog.jp/entry/2019/08/17/190517",
    "en": "Blog Sokei no Chi (Omotesando) https://fujisyuu01.hatenablog.jp/entry/2019/08/17/190517"
   },
   {
    "ja": "ブログ Welcome Tokyo!「君の名は。」の聖地巡礼東京編のまとめ その3「原宿・北参道・表参道」（2018） https://welcometokyo.hatenablog.com/entry/2018/05/01/160000",
    "en": "Blog Welcome Tokyo!, Tokyo locations summary No.3 Harajuku, Kita-sando, Omotesando (2018) https://welcometokyo.hatenablog.com/entry/2018/05/01/160000"
   }
  ]
 },
 {
  "id": "yoyogi",
  "name": {
   "ja": "代々木駅（JR 総武線のホーム）",
   "en": "Yoyogi Station (JR Sobu Line platform)"
  },
  "area": {
   "ja": "東京",
   "en": "Tokyo"
  },
  "address": {
   "ja": "東京都渋谷区代々木一丁目",
   "en": "Yoyogi 1-chome, Shibuya, Tokyo"
  },
  "stand": {
   "ja": "総武線（各駅停車）千葉方面のホームのベンチの近く（改札の中。仮）",
   "en": "Near the benches on the Sobu Line platform for Chiba (inside the gates; sample)"
  },
  "lat": 35.683,
  "lng": 139.70207,
  "cert": "fan",
  "cautions": {
   "ja": [
    "ホームは改札の中です。入るには切符か入場券が要ります",
    "ホームが狭く朝夕は混みます。ベンチを長く使わないでください",
    "黄色い線の内側で撮ってください"
   ],
   "en": [
    "The platform is inside the gates; you need a ticket or platform ticket",
    "The platform is narrow and busy at rush hour. Do not occupy the benches",
    "Stay behind the yellow line"
   ]
  },
  "sources": [
   {
    "ja": "ブログ 舞台巡礼の実録（2016-10-23） https://cycle-junrei.hatenablog.jp/entry/2016/10/23/214716",
    "en": "Blog Butai Junrei no Jitsuroku (2016-10-23) https://cycle-junrei.hatenablog.jp/entry/2016/10/23/214716"
   },
   {
    "ja": "NEWT（令和トラベル）の「君の名は。」聖地の記事 https://newt.net/jpn/mag-750374543634",
    "en": "NEWT (Reiwa Travel) article on Your Name. locations https://newt.net/jpn/mag-750374543634"
   },
   {
    "ja": "ブログ アストラルのつれづれ旅日記（2016-10-26） https://astral-tanbou.com/entry/2016/10/26/210639",
    "en": "Blog Astral travel diary (2016-10-26) https://astral-tanbou.com/entry/2016/10/26/210639"
   },
   {
    "ja": "ブログ Welcome Tokyo!「君の名は。」の聖地巡礼東京編のまとめ その4「JR 代々木駅」（2018） https://welcometokyo.hatenablog.com/entry/2018/05/07/170000",
    "en": "Blog Welcome Tokyo!, Tokyo locations summary No.4 JR Yoyogi Station (2018) https://welcometokyo.hatenablog.com/entry/2018/05/07/170000"
   }
  ]
 },
 {
  "id": "shibuya",
  "name": {
   "ja": "スターバックス SHIBUYA TSUTAYA（QFRONT 2階）",
   "en": "Starbucks SHIBUYA TSUTAYA (QFRONT 2F)"
  },
  "area": {
   "ja": "東京",
   "en": "Tokyo"
  },
  "address": {
   "ja": "東京都渋谷区宇田川町21-6 QFRONT 2階",
   "en": "QFRONT 2F, 21-6 Udagawacho, Shibuya, Tokyo"
  },
  "stand": {
   "ja": "2階の窓ぎわの席から、スクランブル交差点を見下ろす所（仮）",
   "en": "Window seats on the 2nd floor overlooking the scramble crossing (sample)"
  },
  "lat": 35.65983,
  "lng": 139.70038,
  "cert": "fan",
  "cautions": {
   "ja": [
    "営業中のお店です。席を使うときは注文してください",
    "ほかのお客さんや店員さんを撮らないでください",
    "2024年の改装で、店の中は劇中と変わっています"
   ],
   "en": [
    "A working café. Order something if you use a seat",
    "Do not photograph other customers or staff",
    "The interior was renovated in 2024 and differs from the film"
   ]
  },
  "sources": [
   {
    "ja": "NEWT（令和トラベル）の「君の名は。」聖地の記事 https://newt.net/jpn/mag-750374543634",
    "en": "NEWT (Reiwa Travel) article on Your Name. locations https://newt.net/jpn/mag-750374543634"
   },
   {
    "ja": "聖地巡礼ギルド（株式会社LiberT）「君の名は。」 https://libert.co.jp/pilgrimage-guild/kiminona/",
    "en": "Pilgrimage Guild (LiberT) Your Name. https://libert.co.jp/pilgrimage-guild/kiminona/"
   },
   {
    "ja": "聖地巡礼マップ jpcmap（渋谷） https://jpcmap.com/entame/shinkai/kimino_nawa_shibuya",
    "en": "jpcmap (Shibuya) https://jpcmap.com/entame/shinkai/kimino_nawa_shibuya"
   },
   {
    "ja": "ブログ Welcome Tokyo!「君の名は。」の聖地巡礼東京編のまとめ その1「渋谷」（2018） https://welcometokyo.hatenablog.com/entry/2018/04/25/233000",
    "en": "Blog Welcome Tokyo!, Tokyo locations summary No.1 Shibuya (2018) https://welcometokyo.hatenablog.com/entry/2018/04/25/233000"
   }
  ]
 },
 {
  "id": "kinokunizaka",
  "name": {
   "ja": "紀之国坂（首都高4号の高架沿い）",
   "en": "Kinokunizaka slope (along the Shuto Expressway No.4)"
  },
  "area": {
   "ja": "東京",
   "en": "Tokyo"
  },
  "address": {
   "ja": "東京都港区元赤坂二丁目",
   "en": "Moto-Akasaka 2-chome, Minato, Tokyo"
  },
  "stand": {
   "ja": "首都高の高架の下、外堀沿いの歩道（仮）",
   "en": "The sidewalk under the expressway along the moat (sample)"
  },
  "lat": 35.6791,
  "lng": 139.7329,
  "cert": "fan",
  "cautions": {
   "ja": [
    "車の多い道路の脇です。車道に出ないでください",
    "迎賓館は塀の外から見るだけにしてください"
   ],
   "en": [
    "Beside a busy road. Do not step into the roadway",
    "View the State Guest House only from outside the wall"
   ]
  },
  "sources": [
   {
    "ja": "ブログ アストラルのつれづれ旅日記（2016-10-26） https://astral-tanbou.com/entry/2016/10/26/210639",
    "en": "Blog Astral travel diary (2016-10-26) https://astral-tanbou.com/entry/2016/10/26/210639"
   },
   {
    "ja": "ブログ 想景の地（赤坂周辺の首都高4号線沿い） https://fujisyuu01.hatenablog.jp/entry/15000525",
    "en": "Blog Sokei no Chi (along the Shuto Expressway No.4 near Akasaka) https://fujisyuu01.hatenablog.jp/entry/15000525"
   },
   {
    "ja": "ブログ Welcome Tokyo!「君の名は。」の聖地巡礼東京編のまとめ その8「紀之国坂」（2018） https://welcometokyo.hatenablog.com/entry/2018/05/11/180000",
    "en": "Blog Welcome Tokyo!, Tokyo locations summary No.8 Kinokunizaka (2018) https://welcometokyo.hatenablog.com/entry/2018/05/11/180000"
   }
  ]
 },
 {
  "id": "benkeibashi",
  "name": {
   "ja": "弁慶橋（赤坂見附）",
   "en": "Benkei Bridge (Akasaka-mitsuke)"
  },
  "area": {
   "ja": "東京",
   "en": "Tokyo"
  },
  "address": {
   "ja": "東京都千代田区紀尾井町・港区元赤坂",
   "en": "Kioicho, Chiyoda / Moto-Akasaka, Minato, Tokyo"
  },
  "stand": {
   "ja": "橋の歩道から、弁慶濠と首都高を背に（仮）",
   "en": "On the bridge sidewalk, with the Benkei moat and expressway behind (sample)"
  },
  "lat": 35.67886,
  "lng": 139.73625,
  "cert": "fan",
  "cautions": {
   "ja": [
    "歩道が狭い橋です。立ち止まって道をふさがないでください",
    "欄干に乗ったり身を乗り出したりしないでください"
   ],
   "en": [
    "The bridge sidewalk is narrow. Do not block it",
    "Do not climb or lean over the railings"
   ]
  },
  "sources": [
   {
    "ja": "聖地巡礼.com「君の名は。」 https://anime-pilgrimage.com/your-name/",
    "en": "anime-pilgrimage.com Your Name. https://anime-pilgrimage.com/your-name/"
   },
   {
    "ja": "ブログ アストラルのつれづれ旅日記（2016-10-26） https://astral-tanbou.com/entry/2016/10/26/210639",
    "en": "Blog Astral travel diary (2016-10-26) https://astral-tanbou.com/entry/2016/10/26/210639"
   },
   {
    "ja": "ブログ Welcome Tokyo!「君の名は。」の聖地巡礼東京編のまとめ その9「赤坂見附」（2018） https://welcometokyo.hatenablog.com/entry/2018/05/12/170000",
    "en": "Blog Welcome Tokyo!, Tokyo locations summary No.9 Akasaka-mitsuke (2018) https://welcometokyo.hatenablog.com/entry/2018/05/12/170000"
   }
  ]
 },
 {
  "id": "kitasando",
  "name": {
   "ja": "北参道駅（東京メトロ副都心線）",
   "en": "Kita-sando Station (Tokyo Metro Fukutoshin Line)"
  },
  "area": {
   "ja": "東京",
   "en": "Tokyo"
  },
  "address": {
   "ja": "東京都渋谷区千駄ヶ谷四丁目",
   "en": "Sendagaya 4-chome, Shibuya, Tokyo"
  },
  "stand": {
   "ja": "駅の出口のまわり（仮。駅名は劇中に出ず、背景から当てられたもの）",
   "en": "Around the station exits (sample; the station is not named in the film, it was identified from the background)"
  },
  "lat": 35.6785,
  "lng": 139.70541,
  "cert": "fan",
  "cautions": {
   "ja": [
    "出口で人の流れをふさがないでください",
    "駅員さんや通る人を撮らないでください"
   ],
   "en": [
    "Do not block people at the exits",
    "Do not photograph staff or passers-by"
   ]
  },
  "sources": [
   {
    "ja": "NEWT（令和トラベル）の「君の名は。」聖地の記事 https://newt.net/jpn/mag-750374543634",
    "en": "NEWT (Reiwa Travel) article on Your Name. locations https://newt.net/jpn/mag-750374543634"
   },
   {
    "ja": "聖地巡礼ギルド（株式会社LiberT）「君の名は。」 https://libert.co.jp/pilgrimage-guild/kiminona/",
    "en": "Pilgrimage Guild (LiberT) Your Name. https://libert.co.jp/pilgrimage-guild/kiminona/"
   },
   {
    "ja": "ブログ 想景の地（北参道） https://fujisyuu01.hatenablog.jp/entry/2019/08/25/090648",
    "en": "Blog Sokei no Chi (Kita-sando) https://fujisyuu01.hatenablog.jp/entry/2019/08/25/090648"
   },
   {
    "ja": "ブログ Welcome Tokyo!「君の名は。」の聖地巡礼東京編のまとめ その3「原宿・北参道・表参道」（2018） https://welcometokyo.hatenablog.com/entry/2018/05/01/160000",
    "en": "Blog Welcome Tokyo!, Tokyo locations summary No.3 Harajuku, Kita-sando, Omotesando (2018) https://welcometokyo.hatenablog.com/entry/2018/05/01/160000"
   }
  ]
 }
];
const SCENES = [
 {
  "id": "s01",
  "no": 1,
  "chapter": "tokyo",
  "place": "nishishinjuku",
  "title": {
   "ja": "初めて見る、東京の朝",
   "en": "A first morning in Tokyo"
  },
  "photo": "shinjuku_day",
  "keywords": "ビル 朝 東京 新宿",
  "desc": {
   "ja": "入れ替わった三葉が、瀧の部屋の窓から初めて東京の街を見下ろす朝。高層ビルが朝日を受けて並ぶ景色に、山あいの町で育った三葉は思わず息をのみます。",
   "en": "Mitsuha, now in Taki's body, looks out over Tokyo for the first time. The towers in the morning light leave the girl from a mountain town speechless."
  },
  "video": {
   "id": "3KR8_igDs1Y",
   "start": 23,
   "channel": {
    "ja": "東宝MOVIEチャンネル",
    "en": "Toho Movie Channel"
   }
  },
  "quote": "quotes/s01.jpg"
 },
 {
  "id": "s02",
  "no": 2,
  "chapter": "tokyo",
  "place": "nact",
  "title": {
   "ja": "先輩とのデートのカフェ",
   "en": "The café on the date"
  },
  "photo": "nact",
  "keywords": "カフェ 美術館 デート 六本木",
  "desc": {
   "ja": "瀧が、バイト先の先輩・奥寺さんと出かけた日に立ち寄るカフェ。逆さの円すいのような形の上にある席で、二人はぎこちない時間を過ごします。",
   "en": "The café Taki visits on his day out with Okudera, his senior at work. They sit on top of a striking inverted cone, and the date does not go smoothly."
  },
  "video": {
   "id": "3KR8_igDs1Y",
   "start": 20,
   "channel": {
    "ja": "東宝MOVIEチャンネル",
    "en": "Toho Movie Channel"
   }
  },
  "quote": "quotes/s02.jpg"
 },
 {
  "id": "s12",
  "no": 3,
  "chapter": "tokyo",
  "place": "roppongi",
  "title": {
   "ja": "デートの終わり、展望台で",
   "en": "The date ends at the observation deck"
  },
  "photo": null,
  "keywords": "六本木 展望台 デート 奥寺 先輩 東京タワー 夜景",
  "desc": {
   "ja": "瀧（中身は三葉）と奥寺先輩のデート。美術館のあと展望台に寄りますが、話はかみ合わず、気まずいまま別れます。窓の外に東京タワーが見える高い展望台です。",
   "en": "Taki (with Mitsuha inside) on a date with Okudera. After the museum they stop at an observation deck, but the conversation falls flat and they part awkwardly. A high deck with Tokyo Tower outside the window."
  },
  "video": null
 },
 {
  "id": "s03",
  "no": 4,
  "chapter": "tokyo",
  "place": "nishishinjuku",
  "title": {
   "ja": "夜の新宿、ビルの灯り",
   "en": "Shinjuku lights at night"
  },
  "photo": "shinjuku_night",
  "keywords": "夜 ビル 新宿",
  "desc": {
   "ja": "夜の西新宿。ビルの窓の灯りが重なる中を、瀧が一人で歩いて帰る場面です。三葉とのつながりが切れたあとの、静かな東京が描かれます。",
   "en": "Taki walks home alone through Nishi-Shinjuku at night, the office windows still lit. A quiet Tokyo after his connection with Mitsuha is lost."
  },
  "video": {
   "id": "3KR8_igDs1Y",
   "start": 6,
   "channel": {
    "ja": "東宝MOVIEチャンネル",
    "en": "Toho Movie Channel"
   }
  },
  "quote": "quotes/s03.jpg"
 },
 {
  "id": "s04",
  "no": 5,
  "chapter": "tokyo",
  "place": "shinanomachi",
  "title": {
   "ja": "歩道橋から見上げる空",
   "en": "The sky from the footbridge"
  },
  "photo": null,
  "keywords": "歩道橋 空 信濃町",
  "desc": {
   "ja": "信濃町駅前の歩道橋。瀧が空を見上げる場面で、背後にドコモタワーが見えます。何度も出てくる、物語の大事な目印の景色です。",
   "en": "The footbridge in front of Shinanomachi Station. Taki looks up at the sky with the Docomo Tower behind him, a view the film returns to again and again."
  },
  "video": {
   "id": "RBBrZ3d2sJE",
   "start": 31,
   "channel": {
    "ja": "東宝MOVIEチャンネル",
    "en": "Toho Movie Channel"
   }
  },
  "quote": "quotes/s04.jpg"
 },
 {
  "id": "s13",
  "no": 6,
  "chapter": "search",
  "place": "tokyost",
  "title": {
   "ja": "東京駅から、飛騨へ",
   "en": "From Tokyo Station to Hida"
  },
  "photo": null,
  "keywords": "東京駅 新幹線 飛騨 出発 司 奥寺",
  "desc": {
   "ja": "入れ替わりが途絶えたあと、瀧は記憶の中の景色だけを頼りに飛騨へ向かいます。東京駅の新幹線のりばでは、心配した奥寺先輩と司が待っていて、3人で旅に出ます。",
   "en": "After the swaps stop, Taki sets out for Hida with only the scenery in his memory. At the Shinkansen gates of Tokyo Station, Okudera and Tsukasa are waiting, and the three set off together."
  },
  "video": null
 },
 {
  "id": "s05",
  "no": 7,
  "chapter": "search",
  "place": "hidafurukawa",
  "title": {
   "ja": "飛騨の駅に降り立つ",
   "en": "Arriving at a station in Hida"
  },
  "photo": null,
  "keywords": "駅 飛騨 古川 電車",
  "desc": {
   "ja": "瀧が、記憶をたよりに描いた風景画を手に飛騨へ向かう場面。小さな駅に降り立ち、町の人に絵を見せて場所を尋ね歩きます。",
   "en": "Taki travels to Hida with landscape sketches drawn from memory. He gets off at a small station and shows the sketches to people, asking where it is."
  },
  "video": {
   "id": "k4xGqY5IDBE",
   "start": null,
   "channel": {
    "ja": "東宝MOVIEチャンネル",
    "en": "Toho Movie Channel"
   }
  }
 },
 {
  "id": "s06",
  "no": 8,
  "chapter": "search",
  "place": "hidalib",
  "title": {
   "ja": "図書館で、消えた町を調べる",
   "en": "Looking up the lost town in the library"
  },
  "photo": null,
  "keywords": "図書館 飛騨 調べる",
  "desc": {
   "ja": "たどり着いた図書館で、瀧は糸守町の記録を調べ、町に何が起きたかを知ります。物語が大きく動く場面です。",
   "en": "At the library, Taki searches the records of Itomori and learns what happened to the town. The story turns here."
  },
  "video": {
   "id": "3KR8_igDs1Y",
   "start": 43,
   "channel": {
    "ja": "東宝MOVIEチャンネル",
    "en": "Toho Movie Channel"
   }
  },
  "quote": "quotes/s06.jpg"
 },
 {
  "id": "s07",
  "no": 9,
  "chapter": "search",
  "place": "kehi",
  "title": {
   "ja": "町はずれの神社へ",
   "en": "To the shrine on the edge of town"
  },
  "photo": null,
  "keywords": "神社 飛騨 石段",
  "desc": {
   "ja": "町はずれの神社を、三葉と家族が訪れる場面のもとになったと言われる場所です。",
   "en": "A shrine on the edge of town, said to be the model for the shrine Mitsuha and her family visit."
  },
  "video": {
   "id": "k4xGqY5IDBE",
   "start": 19,
   "channel": {
    "ja": "東宝MOVIEチャンネル",
    "en": "Toho Movie Channel"
   }
  },
  "quote": "quotes/s07.jpg"
 },
 {
  "id": "s08",
  "no": 10,
  "chapter": "search",
  "place": "suwa",
  "title": {
   "ja": "糸守湖を思わせる湖",
   "en": "A lake that recalls Itomori"
  },
  "photo": null,
  "keywords": "湖 諏訪 糸守",
  "desc": {
   "ja": "山に囲まれた湖。糸守湖の景色の手がかりになったと言われています。",
   "en": "A lake ringed by mountains, said to have inspired the view of Lake Itomori."
  },
  "video": {
   "id": "3KR8_igDs1Y",
   "start": 24,
   "channel": {
    "ja": "東宝MOVIEチャンネル",
    "en": "Toho Movie Channel"
   }
  },
  "quote": "quotes/s08.jpg"
 },
 {
  "id": "s10",
  "no": 11,
  "chapter": "reunion",
  "place": "maedaminami",
  "title": {
   "ja": "山あいの無人駅から、東京へ",
   "en": "From a mountain halt to Tokyo"
  },
  "photo": null,
  "keywords": "駅 電車 秋田 前田南 三葉 東京",
  "desc": {
   "ja": "制服姿の三葉が、山あいの小さな無人駅から列車に乗り、東京へ向かう場面。待合室・ホーム・階段・電柱の並び、背景の山が、秋田内陸線の前田南駅とよく似ていると話題になりました。",
   "en": "Mitsuha, in her school uniform, boards a train at a small unstaffed halt in the mountains, heading for Tokyo. The shelter, platform, steps, utility poles and mountain backdrop were widely noted as closely resembling Maeda-Minami Station on the Akita Nairiku Line."
  },
  "video": {
   "id": "mPB0GbEUSNg",
   "start": 15,
   "channel": {
    "ja": "東宝MOVIEチャンネル",
    "en": "Toho Movie Channel"
   }
  },
  "quote": "quotes/s10.jpg"
 },
 {
  "id": "s14",
  "no": 12,
  "chapter": "reunion",
  "place": "omotesando",
  "title": {
   "ja": "東京の街で、瀧を探す",
   "en": "Searching Tokyo for Taki"
  },
  "photo": null,
  "keywords": "表参道 原宿 三葉 東京 探す",
  "desc": {
   "ja": "瀧に会いたくて東京に出てきた三葉が、どこにいるかも分からないまま街を歩きます。並木の大通りが、そのころの東京として描かれます。",
   "en": "Wanting to see Taki, Mitsuha comes to Tokyo and walks the streets without knowing where he is. A tree-lined avenue stands for the Tokyo of that time."
  },
  "video": null
 },
 {
  "id": "s15",
  "no": 13,
  "chapter": "reunion",
  "place": "yoyogi",
  "title": {
   "ja": "ホームのベンチで、見つける",
   "en": "Spotting him from a platform bench"
  },
  "photo": null,
  "keywords": "代々木 駅 ホーム ベンチ 総武線 三葉 電車",
  "desc": {
   "ja": "探し疲れてホームのベンチに座る三葉。止まった電車の窓の中に瀧を見つけ、思わず乗り込みます。黄色い帯の総武線のホームです。",
   "en": "Tired from searching, Mitsuha sits on a platform bench. She spots Taki through the window of a stopped train and jumps aboard. The platform of the yellow-striped Sobu Line."
  },
  "video": null
 },
 {
  "id": "s11",
  "no": 14,
  "chapter": "reunion",
  "place": "yotsuya",
  "title": {
   "ja": "満員電車で、組紐を渡す",
   "en": "Handing over the cord on a packed train"
  },
  "photo": null,
  "keywords": "駅 電車 四ツ谷 四谷 組紐 総武線 三葉 瀧",
  "desc": {
   "ja": "東京に出てきた三葉が、四ツ谷駅で混んだ電車に乗り込み、瀧を見つける場面。まだ三葉を知らない瀧に、三葉は髪を結んでいた組紐を手渡します。上から見下ろすホームと、その上を横切る丸ノ内線の高架が目印です。",
   "en": "Having come to Tokyo, Mitsuha boards a packed train at Yotsuya Station and finds Taki. Though he does not yet know her, she hands him the braided cord from her hair. The platforms seen from above, with the Marunouchi Line viaduct crossing over them, are the landmark."
  },
  "video": {
   "id": "mPB0GbEUSNg",
   "start": 19,
   "channel": {
    "ja": "東宝MOVIEチャンネル",
    "en": "Toho Movie Channel"
   }
  },
  "quote": "quotes/s11.jpg"
 },
 {
  "id": "s16",
  "no": 15,
  "chapter": "reunion",
  "place": "shibuya",
  "title": {
   "ja": "交差点を見下ろすカフェで",
   "en": "A café above the crossing"
  },
  "photo": null,
  "keywords": "渋谷 スタバ カフェ 就職活動 交差点 5年後",
  "desc": {
   "ja": "5年後、就職活動中の瀧がカフェで手帳を開き、面接の予定を確かめます。近くの席には、結婚の話をする二人。スクランブル交差点を見下ろす店です。",
   "en": "Five years later, job-hunting Taki checks his interview schedule in a café. At a nearby table, a couple talk about their wedding. The café overlooks the scramble crossing."
  },
  "video": null
 },
 {
  "id": "s17",
  "no": 16,
  "chapter": "reunion",
  "place": "kinokunizaka",
  "title": {
   "ja": "高架の下を、先輩と歩く",
   "en": "Walking under the expressway with Okudera"
  },
  "photo": null,
  "keywords": "紀之国坂 赤坂 首都高 奥寺 先輩 5年後 夕方",
  "desc": {
   "ja": "5年後、社会人になった奥寺先輩と、就職活動中の瀧が夕方に並んで歩きます。頭の上を首都高が走る、外堀沿いの坂道です。",
   "en": "Five years later, Okudera, now working, and job-hunting Taki walk side by side in the evening. A slope along the moat with the expressway overhead."
  },
  "video": null
 },
 {
  "id": "s18",
  "no": 17,
  "chapter": "reunion",
  "place": "benkeibashi",
  "title": {
   "ja": "橋の上で、先輩と別れる",
   "en": "Parting with Okudera on the bridge"
  },
  "photo": null,
  "keywords": "弁慶橋 赤坂見附 奥寺 先輩 5年後 堀",
  "desc": {
   "ja": "坂道に続いて、二人は堀にかかる橋を渡りながら話します。先輩の手には指輪。瀧は何かを探し続けていると言われます。",
   "en": "Continuing on, the two talk as they cross a bridge over the moat. Okudera wears a ring and tells Taki he still seems to be searching for something."
  },
  "video": null
 },
 {
  "id": "s19",
  "no": 18,
  "chapter": "reunion",
  "place": "kitasando",
  "title": {
   "ja": "大人の三葉が使う駅",
   "en": "The station adult Mitsuha uses"
  },
  "photo": null,
  "keywords": "北参道 駅 三葉 5年後 電車 副都心線",
  "desc": {
   "ja": "5年後、東京で暮らす大人の三葉が使う駅。ここから乗った電車で、並んで走る電車の中の瀧と目が合います。駅の名前は劇中に出ず、背景からファンが当てた場所です。",
   "en": "Five years later, the station adult Mitsuha uses in Tokyo. On the train she takes from here, her eyes meet Taki's in a train running alongside. The station is not named in the film; fans identified it from the background."
  },
  "video": null
 },
 {
  "id": "s09",
  "no": 19,
  "chapter": "reunion",
  "place": "suga",
  "title": {
   "ja": "階段で、すれ違う二人",
   "en": "Passing on the stairs"
  },
  "photo": null,
  "keywords": "階段 神社 ラスト 須賀 四谷",
  "desc": {
   "ja": "物語の最後、大人になった二人が階段ですれ違い、振り返る場面。赤い手すりのある神社の階段です。公式のテレビCMには、制服姿の三葉がこの階段を上る姿も映ります。",
   "en": "Near the end, the two, now adults, pass each other on a flight of stairs and turn around. The shrine stairs with red railings. An official TV spot also shows Mitsuha in her school uniform climbing these stairs."
  },
  "video": {
   "id": "mPB0GbEUSNg",
   "start": 18,
   "channel": {
    "ja": "東宝MOVIEチャンネル",
    "en": "Toho Movie Channel"
   }
  },
  "quote": "quotes/s09.jpg"
 }
];
