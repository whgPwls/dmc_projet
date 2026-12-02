import type { ImageAsset } from "@/lib/types/common";

/**
 * 여행지별 대표 음식·볼거리 사진 (여행지 상세 "대표 음식과 볼거리").
 * 키: 여행지 slug → 항목 이름 (data/travel/details.ts의 foods·highlights name과 같아야 한다).
 * 위키백과·위키데이터·위키미디어 커먼즈의 자유 라이선스(CC·퍼블릭 도메인) 사진만 골라
 * 480×360으로 줄여 public/images/spots/ 에 두었다 (2026-12-01, 전부 눈으로 확인). 사진이 없는 항목은 아이콘 자리로 표시된다.
 * 항목 이름을 바꾸면 여기 키도 같이 바꾼다.
 */
const spotImages: Record<string, Record<string, ImageAsset>> = {
  "abudhabi": {
    "루브르 아부다비": {
      "src": "/images/spots/abudhabi-4d87b5b0-v3.jpg",
      "alt": "루브르 아부다비",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Francisco Anzola",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Terrace_(250155753).jpeg",
        "license": "CC BY 3.0"
      }
    },
    "발랄리트": {
      "src": "/images/spots/abudhabi-4c66815d.jpg",
      "alt": "발랄리트",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Mohamed Toorani",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Homemade_Balaleet,_2023.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "살로나": {
      "src": "/images/spots/abudhabi-db42ae13.jpg",
      "alt": "살로나",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "stu_spivack",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Yemenite_vegetable_soup.jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "셰이크 자이드 그랜드 모스크": {
      "src": "/images/spots/abudhabi-a6e7c163.jpg",
      "alt": "셰이크 자이드 그랜드 모스크",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Ramez Habboub",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sheikh_Zayed_Al_Nahyan.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "야스 섬": {
      "src": "/images/spots/abudhabi-55a72cc8.jpg",
      "alt": "야스 섬",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Alberto-g-rovi",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Ferrari_world-abu_dhabi-2011_(19).JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "카스르 알 와탄": {
      "src": "/images/spots/abudhabi-6045d140.jpg",
      "alt": "카스르 알 와탄",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Davide Mauro",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:UAE_Presidential_Palace_entrance_01.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "하리스": {
      "src": "/images/spots/abudhabi-food-1.jpg",
      "alt": "하리스",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Krista",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Al_fanar_harees_(7797136886).jpg",
        "license": "CC BY 2.0"
      }
    }
  },
  "almaty": {
    "메데우·심불락": {
      "src": "/images/spots/almaty-46c8df99.jpg",
      "alt": "메데우·심불락",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Batyrbek.kz",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B5%D0%B4%D0%B5%D1%83,_%D0%90%D0%BB%D0%BC%D0%B0%D1%82%D1%8B,_2023_%D0%B6%D1%8B%D0%BB%D2%93%D1%8B_%D2%9B%D0%B0%D2%A3%D1%82%D0%B0%D1%80_(1).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "베쉬바르막": {
      "src": "/images/spots/almaty-129c92ae.jpg",
      "alt": "베쉬바르막",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Pannet",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:%D0%91%D0%B5%D1%88%D0%B1%D0%B0%D1%80%D0%BC%D0%B0%D0%BA_%D0%B8%D0%B7_%D0%B3%D0%BE%D0%B2%D1%8F%D0%B4%D0%B8%D0%BD%D1%8B_01.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "빅 알마티 호수": {
      "src": "/images/spots/almaty-c5b14f99.jpg",
      "alt": "빅 알마티 호수",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "МаратД",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Big_Almaty_Lake_(2511_m)_and_snowy_peak_of_Soviets_(4317_m)_in_September,_2,_2017.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "샤슬릭": {
      "src": "/images/spots/almaty-food-3.jpg",
      "alt": "샤슬릭",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Игоревич",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Shashlik.jpg",
        "license": "Public domain"
      }
    },
    "차린 협곡": {
      "src": "/images/spots/almaty-5c867680.jpg",
      "alt": "차린 협곡",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Bgag",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Charyn_Canyon,_Kazakhstan_03.jpg",
        "license": "CC0"
      }
    },
    "판필로프 공원·젠코프 성당": {
      "src": "/images/spots/almaty-9155f0a3.jpg",
      "alt": "판필로프 공원·젠코프 성당",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Stomac",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Ascension_Cathedral,_Almaty_KZ.JPG",
        "license": "CC BY 3.0"
      }
    },
    "플로프": {
      "src": "/images/spots/almaty-food-2.jpg",
      "alt": "플로프",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jost Wagner",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Afghan_Palo.jpg",
        "license": "CC BY-SA 1.0"
      }
    }
  },
  "amsterdam": {
    "국립미술관": {
      "src": "/images/spots/amsterdam-80229b2a-v3.jpg",
      "alt": "국립미술관",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Trougnouf (Benoit Brummer)",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:South_facade_of_the_Rijksmuseum_Amsterdam_(DSCF0528).jpg",
        "license": "CC BY 4.0"
      }
    },
    "반 고흐 미술관": {
      "src": "/images/spots/amsterdam-cdd63c00.jpg",
      "alt": "반 고흐 미술관",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "C messier",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Van_Gogh_Museum_7206_rt_HDR.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "비터발렌": {
      "src": "/images/spots/amsterdam-30e42cdb.jpg",
      "alt": "비터발렌",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Takeaway",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Bitterballen_mosterd_mayo.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "스트루프와플": {
      "src": "/images/spots/amsterdam-967fc40a.jpg",
      "alt": "스트루프와플",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Takeaway",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Stroopwafels_01.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "안네 프랑크의 집": {
      "src": "/images/spots/amsterdam-spot-3.jpg",
      "alt": "안네 프랑크의 집",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Dietmar Rabich",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Amsterdam_(NL),_Anne-Frank-Huis_--_2015_--_7185.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "운하 지구": {
      "src": "/images/spots/amsterdam-c7232617.jpg",
      "alt": "운하 지구",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Andrés Barrios",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Imagen_de_los_canales_conc%C3%A9ntricos_en_%C3%81msterdam.png",
        "license": "CC BY-SA 4.0"
      }
    },
    "하링": {
      "src": "/images/spots/amsterdam-c67ae670.jpg",
      "alt": "하링",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Gerda Arendt",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Soused_herring,_Winkel.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "athens": {
    "무사카": {
      "src": "/images/spots/athens-d97d8c8f.jpg",
      "alt": "무사카",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Original: Cuklev",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:%D0%9C%D1%83%D1%81%D0%B0%D0%BA%D0%B0_%D0%BE%D0%B4_%D0%BA%D0%BE%D0%BC%D0%BF%D0%B8%D1%80%D0%B8.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "수니온곶 포세이돈 신전": {
      "src": "/images/spots/athens-33a009f2.jpg",
      "alt": "수니온곶 포세이돈 신전",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "A.Savin",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Attica_06-13_Sounion_20_Temple_of_Poseidon.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "수블라키·기로스": {
      "src": "/images/spots/athens-ab8aa28d.jpg",
      "alt": "수블라키·기로스",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "paPisc from Bologna",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Souvlaki_457.jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "아크로폴리스 박물관": {
      "src": "/images/spots/athens-6918968b.jpg",
      "alt": "아크로폴리스 박물관",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Bandelmug",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Acropolis_Museum_Interior.jpg",
        "license": "CC BY 4.0"
      }
    },
    "아크로폴리스·파르테논": {
      "src": "/images/spots/athens-adf75d93.jpg",
      "alt": "아크로폴리스·파르테논",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Steve Swayne",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:The_Parthenon_in_Athens.jpg",
        "license": "CC BY 2.0"
      }
    },
    "플라카·모나스티라키": {
      "src": "/images/spots/athens-7cf699c8.jpg",
      "alt": "플라카·모나스티라키",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Joanbanjo",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Carrer_del_barri_de_Plaka,_Atenes.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "호리아티키 샐러드": {
      "src": "/images/spots/athens-food-3.jpg",
      "alt": "호리아티키 샐러드",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "User:Jpatokal",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Greece_Food_Horiatiki.JPG",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "auckland": {
    "마웅가화우(마운트 이든)": {
      "src": "/images/spots/auckland-aa5e047b.jpg",
      "alt": "마웅가화우(마운트 이든)",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Avenue",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Mount_Eden_crater_with_Auckland_CBD_and_Rangitoto_skyline.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "바이어덕트 하버": {
      "src": "/images/spots/auckland-41e99ea0.jpg",
      "alt": "바이어덕트 하버",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Ingolfson at English Wikipedia (Original text: Uploader.)",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Viaduct_Basin_Auckland_01.jpg",
        "license": "Public domain"
      }
    },
    "스카이 타워": {
      "src": "/images/spots/auckland-93857ca2.jpg",
      "alt": "스카이 타워",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Krzysztof Golik",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sky_Tower_Auckland_01.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "와이헤케섬": {
      "src": "/images/spots/auckland-6b5277d1.jpg",
      "alt": "와이헤케섬",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "russellstreet",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Waiheke_Island_Vineyard.jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "초록입홍합": {
      "src": "/images/spots/auckland-ad41cafe-v2.jpg",
      "alt": "초록입홍합",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Juan Emilio Prades Bel",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Mejillones_al_vapor,_mejillones_media_concha,_gastronom%C3%ADa_del_Grao_de_Castell%C3%B3n.jpg",
        "license": "CC BY 4.0"
      }
    },
    "파블로바": {
      "src": "/images/spots/auckland-fef44b9b.jpg",
      "alt": "파블로바",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Shixart1985",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Woman_holding_a_beautiful_pavlova_dessert_topped_with_fresh_berries_in_a_bright_kitchen_setting.jpg",
        "license": "CC BY 2.0"
      }
    },
    "피시 앤드 칩스": {
      "src": "/images/spots/auckland-6858a052.jpg",
      "alt": "피시 앤드 칩스",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Grendelkhan",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Fish_and_chips_plate_with_peas.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "bali": {
    "나시고렝": {
      "src": "/images/spots/bali-d84b05ea.jpg",
      "alt": "나시고렝",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Wiki Farazi",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Nasi_goreng_pattaya_20231028_120535.jpg",
        "license": "CC0"
      }
    },
    "따나롯 사원": {
      "src": "/images/spots/bali-de0a0092.jpg",
      "alt": "따나롯 사원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jakub Hałun",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Pura_Tanah_Lot,_Bali,_Indonesia,_20220827_1007_1147.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "바비굴링": {
      "src": "/images/spots/bali-a167286e.jpg",
      "alt": "바비굴링",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "I Kadek Jaya Wiguna",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Babi_Guling.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "사테": {
      "src": "/images/spots/bali-ae55911b.jpg",
      "alt": "사테",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Gunawan Kartapranata",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sate_Udang.JPG",
        "license": "CC BY-SA 4.0"
      }
    },
    "스미냑·짱구 해변": {
      "src": "/images/spots/bali-c638b683.jpg",
      "alt": "스미냑·짱구 해변",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Christophe95",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Seminyak_Beach_02.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "우붓 계단식 논": {
      "src": "/images/spots/bali-241a4ee0.jpg",
      "alt": "우붓 계단식 논",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Vyacheslav Argenberg",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Rice_terraces,_Bali.jpg",
        "license": "CC BY 4.0"
      }
    },
    "울루와뚜 사원": {
      "src": "/images/spots/bali-spot-2.jpg",
      "alt": "울루와뚜 사원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jakub Hałun",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Pura_Luhur_Uluwatu,_Bali,_20220826_0938_0978.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "banff": {
    "앨버타 소고기 스테이크": {
      "src": "/images/spots/banff-5cf13a8a.jpg",
      "alt": "앨버타 소고기 스테이크",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "NV89119",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Steak_dinner_-_Indianapolis_-_2006.jpg",
        "license": "CC BY 2.0"
      }
    },
    "푸틴": {
      "src": "/images/spots/banff-a63f0b9c.jpg",
      "alt": "푸틴",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Antonydstevens",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Poutine_from_Windsor,_ON.jpg",
        "license": "CC0"
      }
    },
    "비버테일": {
      "src": "/images/spots/banff-62b025f8.jpg",
      "alt": "비버테일",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Arge300exx",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Fried_Dough_Toppings.jpg",
        "license": "Public domain"
      }
    },
    "레이크 루이스": {
      "src": "/images/spots/banff-3b4ed410.jpg",
      "alt": "레이크 루이스",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Chensiyuan",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:1_lake_louise_pano_2019.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "모레인 호수": {
      "src": "/images/spots/banff-eab5c075.jpg",
      "alt": "모레인 호수",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Tobias Alt, Tobi 87",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Moraine_Lake-Banff_NP.JPG",
        "license": "CC BY-SA 4.0"
      }
    },
    "밴프 곤돌라": {
      "src": "/images/spots/banff-d36bf1b9.jpg",
      "alt": "밴프 곤돌라",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Milan Suvajac",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Banff-National-Park_AB_Banff-Gondola_2022-09-25_(9).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "아이스필드 파크웨이": {
      "src": "/images/spots/banff-8582ffb1.jpg",
      "alt": "아이스필드 파크웨이",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Florian Fuchs",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Bow_Lake_beim_Icefields_Parkway.jpg",
        "license": "CC BY 3.0"
      }
    }
  },
  "bangkok": {
    "똠얌꿍": {
      "src": "/images/spots/bangkok-a4be382c.jpg",
      "alt": "똠얌꿍",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Boonlert Aroonpiboon",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Tom_Yum_with_Clear_Soup.jpg",
        "license": "CC0"
      }
    },
    "망고 찹쌀밥": {
      "src": "/images/spots/bangkok-f745d2b4.jpg",
      "alt": "망고 찹쌀밥",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Dennis Wong from Hong Kong, Hong Kong",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Mango_sticy_rice_(3859549574).jpg",
        "license": "CC BY 2.0"
      }
    },
    "아유타야": {
      "src": "/images/spots/bangkok-53d1124d-v3.jpg",
      "alt": "아유타야",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Diego Delso",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Templo_Mahathat,_Ayutthaya,_Tailandia,_2013-08-23,_DD_08.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "왓 아룬": {
      "src": "/images/spots/bangkok-spot-2.jpg",
      "alt": "왓 아룬",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Mastertongapollo",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:%E0%B9%80%E0%B8%88%E0%B8%94%E0%B8%B5%E0%B8%A2%E0%B9%8C%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%98%E0%B8%B2%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B8%87%E0%B8%9B%E0%B8%A3%E0%B8%B2%E0%B8%87%E0%B8%84%E0%B9%8C%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AD%E0%B8%A3%E0%B8%B8%E0%B8%932.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "왕궁·왓 프라깨우": {
      "src": "/images/spots/bangkok-9efcf045.jpg",
      "alt": "왕궁·왓 프라깨우",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Nawit science",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Temple_of_the_Emerald_Buddha.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "짜뚜짝 주말 시장": {
      "src": "/images/spots/bangkok-19ea4928-v3.jpg",
      "alt": "짜뚜짝 주말 시장",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Christophe95",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Chatuchak_Weekend_Market_2.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "팟타이": {
      "src": "/images/spots/bangkok-cf410c46.jpg",
      "alt": "팟타이",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Takeaway",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Phat_Thai_kung_Chang_Khien_street_stall.jpg",
        "license": "CC BY-SA 3.0"
      }
    }
  },
  "barcelona": {
    "고딕 지구": {
      "src": "/images/spots/barcelona-aee0df2a.jpg",
      "alt": "고딕 지구",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Llull",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Barcelona_-_Carrer_del_Bisbe.jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "구엘 공원": {
      "src": "/images/spots/barcelona-c267580a.jpg",
      "alt": "구엘 공원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Bernard Gagnon",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Park_G%C3%BCell_02.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "바르셀로네타 해변": {
      "src": "/images/spots/barcelona-c53a1d0a.jpg",
      "alt": "바르셀로네타 해변",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "CPG83",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Platja_de_la_Barceloneta_02.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "사그라다 파밀리아": {
      "src": "/images/spots/barcelona-57d984c1.jpg",
      "alt": "사그라다 파밀리아",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Didier Descouens",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Barcelona_-_Exterior_of_the_Apse_of_the_Sagrada_Fam%C3%ADlia_-_Western_exposure.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "타파스": {
      "src": "/images/spots/barcelona-6f531d6d.jpg",
      "alt": "타파스",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Elemaki",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:TapasenBarcelona.JPG",
        "license": "CC BY 3.0"
      }
    },
    "파에야": {
      "src": "/images/spots/barcelona-b95205fc.jpg",
      "alt": "파에야",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Wilfredor",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Paella_de_fruit_de_mer.jpg",
        "license": "CC0"
      }
    },
    "하몽": {
      "src": "/images/spots/barcelona-food-3.jpg",
      "alt": "하몽",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Martin Abegglen from Bern, Switzerland",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Jamon_(7597350356).jpg",
        "license": "CC BY-SA 2.0"
      }
    }
  },
  "beijing": {
    "만리장성": {
      "src": "/images/spots/beijing-5446e819.jpg",
      "alt": "만리장성",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Velatrix",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Great_Wall_of_China_July_2006.JPG",
        "license": "CC0"
      }
    },
    "베이징 덕": {
      "src": "/images/spots/beijing-food-1.jpg",
      "alt": "베이징 덕",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "City Foodsters",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Peking_Duck,_2014_(02).jpg",
        "license": "CC BY 2.0"
      }
    },
    "솬양러우": {
      "src": "/images/spots/beijing-c1f961f9.jpg",
      "alt": "솬양러우",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "N509FZ",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Instant-boiled_mutton_hot_pot_at_Yangfang_Shengli_(20200111153612).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "이화원": {
      "src": "/images/spots/beijing-spot-4.jpg",
      "alt": "이화원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Zhangzhe0101",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Scenery_of_Longevity_Hill.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "자금성": {
      "src": "/images/spots/beijing-88641cab.jpg",
      "alt": "자금성",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Pixelflake",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:The_Forbidden_City_-_View_from_Coal_Hill.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "자장몐": {
      "src": "/images/spots/beijing-food-2.jpg",
      "alt": "자장몐",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Ynotswim at English Wikipedia",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Zhajiangmia.jpg",
        "license": "Public domain"
      }
    },
    "천단": {
      "src": "/images/spots/beijing-9e24dd1f.jpg",
      "alt": "천단",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Balon Greyjoy",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:20200110_Temple_of_Heaven-1.jpg",
        "license": "CC0"
      }
    }
  },
  "beppu": {
    "긴린코 호수": {
      "src": "/images/spots/beppu-43826f8e.jpg",
      "alt": "긴린코 호수",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Ivan P",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Lake_Kinrin_in_Yufuin,_Oita_-_October_2026_(02).jpg",
        "license": "CC0"
      }
    },
    "도리텐": {
      "src": "/images/spots/beppu-01f712ed.jpg",
      "alt": "도리텐",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Asturio Cantabrio",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Toriten_Sengokuya_ac_(1).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "벳푸 지옥 순례": {
      "src": "/images/spots/beppu-1908a63f-v3.jpg",
      "alt": "벳푸 지옥 순례",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Leyo",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Chinoike_Jigoku.jpg",
        "license": "CC BY-SA 2.5 ch"
      }
    },
    "분고규": {
      "src": "/images/spots/beppu-63f3f4b8-v2.jpg",
      "alt": "분고규",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "John Thompson from Iqaluit",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:A_20_oz_Grass-fed,_Nebraska-raised_Bone-in_Rib_Steak_(6650434889).jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "우미지고쿠": {
      "src": "/images/spots/beppu-ac470068.jpg",
      "alt": "우미지고쿠",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "663highland",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Beppu_Umi-jigoku04n4272.jpg",
        "license": "CC BY 2.5"
      }
    },
    "유노쓰보 거리": {
      "src": "/images/spots/beppu-542c034e.jpg",
      "alt": "유노쓰보 거리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "そらみみ",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Yunotsubo-Yokocho_in_Yufuin_Hot_Spring.JPG",
        "license": "CC BY-SA 4.0"
      }
    },
    "지옥찜": {
      "src": "/images/spots/beppu-f7e6423b.jpg",
      "alt": "지옥찜",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "極地狐",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:%E6%B0%B7_%E5%9C%B0%E7%8D%84%E8%92%B8%E3%81%97_%E3%81%95%E3%81%A4%E3%81%BE%E3%81%84%E3%82%82_%E7%8E%89%E5%AD%90_%E3%81%A8%E3%81%86%E3%82%82%E3%82%8D%E3%81%93%E3%81%97_(21457061596).jpg",
        "license": "CC BY-SA 2.0"
      }
    }
  },
  "berlin": {
    "커리부어스트": {
      "src": "/images/spots/berlin-2917bb01.jpg",
      "alt": "커리부어스트",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Richard Mischau, Britta Mischau",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Currywurst-2024.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "되네르 케밥": {
      "src": "/images/spots/berlin-e00ef90d.jpg",
      "alt": "되네르 케밥",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "AleGranholm",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:D%C3%B6ner_Kebab,_Berlin,_2010_(01).jpg",
        "license": "CC BY 2.0"
      }
    },
    "아이스바인": {
      "src": "/images/spots/berlin-8a43e223.jpg",
      "alt": "아이스바인",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Silar",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:020210828_Pilzner_Eisbein,_Taurus.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "브란덴부르크 문": {
      "src": "/images/spots/berlin-109c5618.jpg",
      "alt": "브란덴부르크 문",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Thomas Wolf, www.foto-tw.de",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Brandenburger_Tor_morgens.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "박물관 섬": {
      "src": "/images/spots/berlin-4053d886.jpg",
      "alt": "박물관 섬",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Thomas Wolf, www.foto-tw.de",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Berlin_Museumsinsel_Fernsehturm.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "이스트사이드 갤러리": {
      "src": "/images/spots/berlin-d02a3cad.jpg",
      "alt": "이스트사이드 갤러리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Ank Kumar",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Erwin_Mauer,_East_Side_Gallery_(Ank_Kumar,_INFOSYS_Limited)_12.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "국회의사당": {
      "src": "/images/spots/berlin-fca3fb8e.jpg",
      "alt": "국회의사당",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jürgen Matern",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Reichstag_building_Berlin_view_from_west_before_sunset.jpg",
        "license": "CC BY-SA 3.0"
      }
    }
  },
  "bohol": {
    "칼라마이": {
      "src": "/images/spots/bohol-24895f97.jpg",
      "alt": "칼라마이",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Obsidian Soul",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Calamay.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "우베 할라야": {
      "src": "/images/spots/bohol-d39b578a.jpg",
      "alt": "우베 할라야",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Obsidian Soul",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Ube_halaya_-_mashed_purple_yam_(Philippines)_01.jpg",
        "license": "CC0"
      }
    },
    "키닐라우": {
      "src": "/images/spots/bohol-1d85e98b.jpg",
      "alt": "키닐라우",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "whologwhy",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:KINILAW_(Carcar,_Cebu).jpg",
        "license": "CC BY 2.0"
      }
    },
    "초콜릿 힐": {
      "src": "/images/spots/bohol-a082473c.jpg",
      "alt": "초콜릿 힐",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "P199",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Chocolate_Hills_overview.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "안경원숭이 보호구역": {
      "src": "/images/spots/bohol-4c2375f6.jpg",
      "alt": "안경원숭이 보호구역",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Charles J. Sharp",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Philippine_tarsier_(Carlito_syrichta_fraterculus)_Bohol.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "로복 강": {
      "src": "/images/spots/bohol-1a5286aa.jpg",
      "alt": "로복 강",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Renz Rueda",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Loboc_River_01.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "발리카삭 섬": {
      "src": "/images/spots/bohol-36952de7.jpg",
      "alt": "발리카삭 섬",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Ric V Obedencio",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Balicasag_Island,_Panglao,_Bohol.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "boracay": {
    "레촌": {
      "src": "/images/spots/boracay-678cfe98.jpg",
      "alt": "레촌",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "IndayLiburan",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Lechon_Baboy_sa_Sugbo_Mercado.jpg",
        "license": "CC BY 4.0"
      }
    },
    "루호산 전망대": {
      "src": "/images/spots/boracay-c13f5890.jpg",
      "alt": "루호산 전망대",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "LMP 2001",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Boracay_view_from_Mount_Luho_2012-10-27.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "망고 셰이크": {
      "src": "/images/spots/boracay-6acfb942.jpg",
      "alt": "망고 셰이크",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "MarvinBikolano",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Mango_Shake_2.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "시니강": {
      "src": "/images/spots/boracay-food-2.jpg",
      "alt": "시니강",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "??? ??? from San Francisco, California, USA",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sinigang_na_Baboy.jpg",
        "license": "CC BY 2.0"
      }
    },
    "파라우 세일링": {
      "src": "/images/spots/boracay-eca5ce35.jpg",
      "alt": "파라우 세일링",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "MARKOFRANCO",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Boracay_Island.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "푸카셸 비치": {
      "src": "/images/spots/boracay-e0d8a5f2.jpg",
      "alt": "푸카셸 비치",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Tirakatol",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Puka_beach,_boracay_island.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "화이트비치": {
      "src": "/images/spots/boracay-40b6dd90.jpg",
      "alt": "화이트비치",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jhun Sacapano",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Boracay_White_Beach.png",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "brisbane": {
    "골드코스트": {
      "src": "/images/spots/brisbane-87d34bd3.jpg",
      "alt": "골드코스트",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Donaldytong",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Surfers_Paradise_Dec_2013.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "론파인 코알라 보호구역": {
      "src": "/images/spots/brisbane-7663588b.jpg",
      "alt": "론파인 코알라 보호구역",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Figaro at English Wikipedia",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Rainbow_Lorikeet_-feeding_time_-Lone_Pine_Koala_Sanctuary-2005.JPG",
        "license": "Public domain"
      }
    },
    "모어턴베이 버그": {
      "src": "/images/spots/brisbane-14132a72.jpg",
      "alt": "모어턴베이 버그",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Kingturkey",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Cooked_whole_Moreton_Bay_Bug.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "바라문디": {
      "src": "/images/spots/brisbane-4359fc1b-v2.jpg",
      "alt": "바라문디",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Peachyeung316",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Pan_fried_barramundi_with_mint_pesto_cream_sauce.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "사우스뱅크 파크랜드": {
      "src": "/images/spots/brisbane-ee84da97.jpg",
      "alt": "사우스뱅크 파크랜드",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Anonymous",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:At_the_Parklands_at_South_Bank,_South_Brisbane,_2021.jpg",
        "license": "CC BY 4.0"
      }
    },
    "스토리 브리지": {
      "src": "/images/spots/brisbane-f06c061a.jpg",
      "alt": "스토리 브리지",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "pauls parking",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Brisbane_Riverfire_2009_Bridge.jpg",
        "license": "CC BY 2.0"
      }
    },
    "플랫 화이트": {
      "src": "/images/spots/brisbane-food-354e3275.jpg",
      "alt": "플랫 화이트",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "GeorgeMichaelFarewell",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Flat_white_coffee_with_pretty_feather_pattern.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "budapest": {
    "국회의사당": {
      "src": "/images/spots/budapest-fca3fb8e.jpg",
      "alt": "국회의사당",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Dirk Beyer",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Budapest_Parliament_4604.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "굴뚝빵": {
      "src": "/images/spots/budapest-e690cd95.jpg",
      "alt": "굴뚝빵",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Andy Li",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Oreo_chimney_cake_-_Yummy_K%C5%A9rt%C3%B5s_2025-04-10.jpg",
        "license": "CC0"
      }
    },
    "굴라시": {
      "src": "/images/spots/budapest-77568082.jpg",
      "alt": "굴라시",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Lily15",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Gulyas080.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "랑고시": {
      "src": "/images/spots/budapest-60791415.jpg",
      "alt": "랑고시",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "sikeri",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Langos_Eger_Hungary.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "부다 왕궁·어부의 요새": {
      "src": "/images/spots/budapest-75870db3.jpg",
      "alt": "부다 왕궁·어부의 요새",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Brian Adamson",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Hal%C3%A1szb%C3%A1stya_2017.jpg",
        "license": "CC BY 2.0"
      }
    },
    "세체니 다리": {
      "src": "/images/spots/budapest-7985829b.jpg",
      "alt": "세체니 다리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Wilfredor",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sz%C3%A9chenyi_Chain_Bridge_in_Budapest_at_night.jpg",
        "license": "CC0"
      }
    },
    "세체니 온천": {
      "src": "/images/spots/budapest-spot-ec4bed0e.jpg",
      "alt": "세체니 온천",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Marc Ryckaert (MJJR)",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Budapest_Sz%C3%A9chenyi_Baths_R01.jpg",
        "license": "CC BY 3.0"
      }
    }
  },
  "cairns": {
    "바라문디": {
      "src": "/images/spots/cairns-4359fc1b.jpg",
      "alt": "바라문디",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Chris Olszewski",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Barramundi_dish,_Robin_Hood_Hotel,_Orange,_2026.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "머드크랩": {
      "src": "/images/spots/cairns-41973898.jpg",
      "alt": "머드크랩",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "megawatts86",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Chilli_crab-02.jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "열대 과일": {
      "src": "/images/spots/cairns-c0c3f16c.jpg",
      "alt": "열대 과일",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Asamboi",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Vanuatu_Tropical_Fruit_Platter.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "그레이트배리어리프": {
      "src": "/images/spots/cairns-cc3ba8f2.jpg",
      "alt": "그레이트배리어리프",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Alphasauce",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Heart_Reef_and_Lagoon_Great_Barrier_Reef.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "쿠란다": {
      "src": "/images/spots/cairns-61901fc3.jpg",
      "alt": "쿠란다",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Matt Blank",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Kuranda_Scenic_Railway_01.jpg",
        "license": "CC BY 2.0"
      }
    },
    "데인트리 열대우림": {
      "src": "/images/spots/cairns-82f18929.jpg",
      "alt": "데인트리 열대우림",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Killerscene",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Daintree_Rainforest_4.jpg",
        "license": "CC0"
      }
    },
    "에스플러네이드 라군": {
      "src": "/images/spots/cairns-ee061c53.jpg",
      "alt": "에스플러네이드 라군",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Chris Olszewski",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Esplanade_Lagoon,_Cairns,_2025,_13.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "cairo": {
    "기자 피라미드와 스핑크스": {
      "src": "/images/spots/cairo-0b447ba9.jpg",
      "alt": "기자 피라미드와 스핑크스",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Hesham Ebaid",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sphinx_with_the_third_pyramid.jpg",
        "license": "CC0"
      }
    },
    "나일강 펠루카": {
      "src": "/images/spots/cairo-39edc5a1.jpg",
      "alt": "나일강 펠루카",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Marc Ryckaert (MJJR)",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Felucca_R02.jpg",
        "license": "CC BY 3.0"
      }
    },
    "대이집트 박물관(GEM)": {
      "src": "/images/spots/cairo-81d672df.jpg",
      "alt": "대이집트 박물관(GEM)",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Amr F.Nagy",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Grand_Egyptian_Museum_2025.jpg",
        "license": "Public domain"
      }
    },
    "칸 엘 칼릴리 시장": {
      "src": "/images/spots/cairo-75e9bda1.jpg",
      "alt": "칸 엘 칼릴리 시장",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Heba otefy",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:%D8%AE%D8%A7%D9%86_%D8%A7%D9%84%D8%AE%D9%84%D9%8A%D9%84%D9%8A_1.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "코샤리": {
      "src": "/images/spots/cairo-food-1.jpg",
      "alt": "코샤리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Dina Said",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Egyptian_food_Koshary.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "타메이야": {
      "src": "/images/spots/cairo-2de5987b.jpg",
      "alt": "타메이야",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Miansari66",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Falafel_1.JPG",
        "license": "CC0"
      }
    },
    "풀 메담마스": {
      "src": "/images/spots/cairo-47298237.jpg",
      "alt": "풀 메담마스",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Abdullah Geelah",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Ful_medames_(arabic_meal).jpg",
        "license": "CC BY-SA 3.0"
      }
    }
  },
  "cancun": {
    "마야 박물관·산미겔리토 유적": {
      "src": "/images/spots/cancun-b4c37bca.jpg",
      "alt": "마야 박물관·산미겔리토 유적",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "David Stanley from Nanaimo, Canada",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:San_Miguelito_Ruins_(12973805005).jpg",
        "license": "CC BY 2.0"
      }
    },
    "세비체": {
      "src": "/images/spots/cancun-8a36e6aa.jpg",
      "alt": "세비체",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "No machine-readable author provided. Manuel González Olae…",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Ceviche_del_Per%C3%BA.jpg",
        "license": "CC BY 3.0"
      }
    },
    "이슬라 무헤레스": {
      "src": "/images/spots/cancun-2eac25e9.jpg",
      "alt": "이슬라 무헤레스",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Šarūnas Burdulis from USA",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Birds_eye_view_of_Isla_Mujeres_(4257542920).jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "치첸이트사": {
      "src": "/images/spots/cancun-spot-3.jpg",
      "alt": "치첸이트사",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Daniel Schwen",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Chichen_Itza_2.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "코치니타 피빌": {
      "src": "/images/spots/cancun-08361c17.jpg",
      "alt": "코치니타 피빌",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Petrvs III",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Cochinita_Pibil_Casera,_M%C3%A9xico.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "타코 알 파스토르": {
      "src": "/images/spots/cancun-e2717d23.jpg",
      "alt": "타코 알 파스토르",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Matt Saunders",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Tacos-al-Pastor.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "호텔존 해변": {
      "src": "/images/spots/cancun-cf068e71.jpg",
      "alt": "호텔존 해변",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Luka Peternel",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Cancun-beach-Mexico-2016-Luka-Peternel.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "cebu": {
    "레촌": {
      "src": "/images/spots/cebu-678cfe98-v2.jpg",
      "alt": "레촌",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Bim24",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Lechon_Cebu_2.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "막탄섬 리조트": {
      "src": "/images/spots/cebu-d59b9a39.jpg",
      "alt": "막탄섬 리조트",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Lsj",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Mactan-beach.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "망고": {
      "src": "/images/spots/cebu-a5ea71b3.jpg",
      "alt": "망고",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Obsidian Soul",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Carabao_mangoes_(Philippines).jpg",
        "license": "CC0"
      }
    },
    "보홀": {
      "src": "/images/spots/cebu-spot-3.jpg",
      "alt": "보홀",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Philip Nalangan",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Chocolate_Hills_Bohol_Philippines.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "산토니뇨 성당": {
      "src": "/images/spots/cebu-76368475.jpg",
      "alt": "산토니뇨 성당",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Patrickroque01",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Basilica_Minore_del_Santo_Ni%C3%B1o_de_Cebu_(Osme%C3%B1a_Boulevard,_Cebu_City;_09-05-2022).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "해산물 바비큐": {
      "src": "/images/spots/cebu-5f6d1812.jpg",
      "alt": "해산물 바비큐",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Martin Michlmayr",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Seafood_on_grill_001.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "호핑 투어": {
      "src": "/images/spots/cebu-43dcd8e8.jpg",
      "alt": "호핑 투어",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Marek Ślusarczyk (Tupungato) Photo portfolio",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:04_Palawan_tourism_-_island_hopping_tour_B_visiting_Snake_Island_sandbar.jpg",
        "license": "CC BY 3.0"
      }
    }
  },
  "chengdu": {
    "두장옌·칭청산": {
      "src": "/images/spots/chengdu-f9c3e713.jpg",
      "alt": "두장옌·칭청산",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "星星",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Dujiang_Weir.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "마파두부": {
      "src": "/images/spots/chengdu-605ef3a2.jpg",
      "alt": "마파두부",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Archon6812",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Billyfoodmabodofu3.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "무후사·진리": {
      "src": "/images/spots/chengdu-692c8c06.jpg",
      "alt": "무후사·진리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Mitch Altman",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Temple_of_Marquis_Wu,_Chengdu,_Oct-2019_05.jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "쓰촨 훠궈": {
      "src": "/images/spots/chengdu-ad734784.jpg",
      "alt": "쓰촨 훠궈",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Praneeth Thalla",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Hot_Pot.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "청두 판다 기지": {
      "src": "/images/spots/chengdu-6ba6d04c.jpg",
      "alt": "청두 판다 기지",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Kreisverkehrsampel",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Chengdu_Research_Base_Eingang.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "촨촨샹": {
      "src": "/images/spots/chengdu-050aeae5.jpg",
      "alt": "촨촨샹",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Fumikas Sagisavas",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Chengdu_bobo_chicken_skewers.jpg",
        "license": "CC0"
      }
    },
    "콴자이샹쯔": {
      "src": "/images/spots/chengdu-1094a925.jpg",
      "alt": "콴자이샹쯔",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Daderot",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Gourds_-_Kuanzhai_Alleys_-_Chengdu,_China_-_DSC05327.jpg",
        "license": "CC0"
      }
    }
  },
  "chiangmai": {
    "구시가지·타패 게이트": {
      "src": "/images/spots/chiangmai-27cf42c3.jpg",
      "alt": "구시가지·타패 게이트",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Hartmann Linge",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:201703291111a_Chiang_Mai,_City_Wall,_Tha_Phae_Gate.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "깽항레": {
      "src": "/images/spots/chiangmai-b778610e.jpg",
      "alt": "깽항레",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Takeaway",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Kaeng_khua_kraduk_mu.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "님만해민": {
      "src": "/images/spots/chiangmai-d986ec23.jpg",
      "alt": "님만해민",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "FredTC",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Groot_cannabis-teken_verdwenen_in_Chiang_Mai_IMG20240318210023.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "선데이 워킹 스트리트": {
      "src": "/images/spots/chiangmai-51a85ccd.jpg",
      "alt": "선데이 워킹 스트리트",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "LannaPhoto",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:ThaPaeWalkingStreet3.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "싸이우아": {
      "src": "/images/spots/chiangmai-03c0965e.jpg",
      "alt": "싸이우아",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Isan1985",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Lao_Sai_Oua.png",
        "license": "CC BY-SA 4.0"
      }
    },
    "왓 프라탓 도이수텝": {
      "src": "/images/spots/chiangmai-d42fd06d-v3.jpg",
      "alt": "왓 프라탓 도이수텝",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Alex Kovacheva",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Thailand_Wat_Phra_That_Doi_Suthep_Temple_Golden_Mount_with_Buddha_Statues.JPG",
        "license": "CC BY-SA 4.0"
      }
    },
    "카오소이": {
      "src": "/images/spots/chiangmai-49627b80.jpg",
      "alt": "카오소이",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Chainwit.",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Khao_Soi_Northern_Thai_food_%E0%B8%82%E0%B9%89%E0%B8%B2%E0%B8%A7%E0%B8%8B%E0%B8%AD%E0%B8%A2_%E0%B8%9C%E0%B8%B1%E0%B8%81%E0%B8%94%E0%B8%AD%E0%B8%87.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "dalat": {
    "반짱느엉": {
      "src": "/images/spots/dalat-2820ac4b.jpg",
      "alt": "반짱느엉",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Huutai11791",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Pizzabanhtrangnuong1.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "반깐": {
      "src": "/images/spots/dalat-228b4a4b.jpg",
      "alt": "반깐",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "avlxyz",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Frying_Banh_Can_and_meat_balls.jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "아보카도 아이스크림": {
      "src": "/images/spots/dalat-f5046078.jpg",
      "alt": "아보카도 아이스크림",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Aerous",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Dirty_ice_cream_avocado_flavor.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "쑤언흐엉 호수": {
      "src": "/images/spots/dalat-653d2784.jpg",
      "alt": "쑤언흐엉 호수",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "P. Hughes",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Da_Lat_-_Xuan_Huong_Lake.jpg",
        "license": "CC BY 4.0"
      }
    },
    "크레이지 하우스": {
      "src": "/images/spots/dalat-73808ff8.jpg",
      "alt": "크레이지 하우스",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Kelisi",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:HangNgaCrazyHouse2.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "다딴라 폭포": {
      "src": "/images/spots/dalat-00220cf0.jpg",
      "alt": "다딴라 폭포",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Du Tran",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Datanla_Waterfall_1.jpg",
        "license": "CC BY 2.0"
      }
    },
    "달랏 야시장": {
      "src": "/images/spots/dalat-d277b452.jpg",
      "alt": "달랏 야시장",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "The Erica Chang",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Dalat_night_market_-_panoramio.jpg",
        "license": "CC BY 3.0"
      }
    }
  },
  "dalian": {
    "해산물 요리": {
      "src": "/images/spots/dalian-8c16aaf1.jpg",
      "alt": "해산물 요리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jason M. C., Han",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Autumn_food_1st.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "먼쯔": {
      "src": "/images/spots/dalian-d4c69998.jpg",
      "alt": "먼쯔",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "JacobLyu",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sanxian_Menzi_at_a_Restaurant_in_Dalian_20251122.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "궈바오러우": {
      "src": "/images/spots/dalian-bdb89a11.jpg",
      "alt": "궈바오러우",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "N509FZ",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Guobaorou_at_Zhenbutong,_Changchun_(20220826174428).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "빈하이루": {
      "src": "/images/spots/dalian-b7344db6.jpg",
      "alt": "빈하이루",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "燃玉",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:%E6%BB%A8%E6%B5%B7%E4%B8%AD%E8%B7%AF%E7%BA%A65000%E7%B1%B3(retouched).jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "라오후탄 해양공원": {
      "src": "/images/spots/dalian-a7d81c80.jpg",
      "alt": "라오후탄 해양공원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "CEphoto, Uwe Aranas",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Dalian_Liaoning_China_Laohutan-Ocean-Park-01.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "뤼순 감옥 옛터": {
      "src": "/images/spots/dalian-afc3a8d6.jpg",
      "alt": "뤼순 감옥 옛터",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "红烧腰果",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:%E6%97%85%E9%A1%BA%E7%9B%91%E7%8B%B1%E5%BB%BA%E7%AD%91.jpg",
        "license": "CC BY 4.0"
      }
    },
    "싱하이 광장": {
      "src": "/images/spots/dalian-33295148.jpg",
      "alt": "싱하이 광장",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "HSJ233",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Xinghai_Square_.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "danang": {
    "미꽝": {
      "src": "/images/spots/danang-354d4f18.jpg",
      "alt": "미꽝",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Christopher Crouzet",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:M%C3%AC_Qu%E1%BA%A3ng,_Da_Nang,_Vietnam.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "미케 해변": {
      "src": "/images/spots/danang-spot-1.jpg",
      "alt": "미케 해변",
      "width": 480,
      "height": 360,
      "credit": {
        "author": ". Ray in Manila",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:My_Khe_Beach,_Da_Nang,_Vietnam.jpg",
        "license": "CC BY 2.0"
      }
    },
    "바나힐": {
      "src": "/images/spots/danang-spot-3.jpg",
      "alt": "바나힐",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Fa2f",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Ba_Na_Resort_Da_Nang,_Vietnam.jpg",
        "license": "CC BY 3.0"
      }
    },
    "반쎄오": {
      "src": "/images/spots/danang-42e7cc86.jpg",
      "alt": "반쎄오",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Andy Li",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Crispy_Vietnamese_Pancake_(Banh_Xeo)_-_Xin_Chao,_Eastbourne_2026-08-14_(1).jpg",
        "license": "CC0"
      }
    },
    "분짜까": {
      "src": "/images/spots/danang-f0794c13.jpg",
      "alt": "분짜까",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Everyday English",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Bun_cha_ca.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "용다리": {
      "src": "/images/spots/danang-75b3c7aa.jpg",
      "alt": "용다리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Bùi Thụy Đào Nguyên",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:C%E1%BA%A7u_R%E1%BB%93ng.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "호이안 구시가지": {
      "src": "/images/spots/danang-d56838a4.jpg",
      "alt": "호이안 구시가지",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Steffen Schmitz (more photos)",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:H%E1%BB%99i_An,_Ancient_Town,_2020-01_CN-06.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "doha": {
    "내해(코르 알 우다이드) 사막 투어": {
      "src": "/images/spots/doha-ba86c152.jpg",
      "alt": "내해(코르 알 우다이드) 사막 투어",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Em and Ernie @ Flickr",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Dunes_at_Khawr_al_Udayd_in_2004.jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "발랄리트": {
      "src": "/images/spots/doha-4c66815d.jpg",
      "alt": "발랄리트",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Nawal Abbas",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sago_Balaleet_Pasta_Arab_Arabia_Arabian.jpg",
        "license": "CC0"
      }
    },
    "수크 와키프": {
      "src": "/images/spots/doha-e77a53b6.jpg",
      "alt": "수크 와키프",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Diego Delso",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Souq_Waqif,_Doha,_Catar,_2013-08-05,_DD_84.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "이슬람 예술 박물관": {
      "src": "/images/spots/doha-a8fec89d.jpg",
      "alt": "이슬람 예술 박물관",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Picture taken by Aju George Chris &amp; uploaded by Creat…",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Fisherman_on_the_Doha_Corniche_next_to_the_Islamic_Museum.jpg",
        "license": "CC BY 2.0"
      }
    },
    "카타르 국립박물관": {
      "src": "/images/spots/doha-2ba6bdd9.jpg",
      "alt": "카타르 국립박물관",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "CallMeBarcode",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:National_Museum_of_Qatar.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "타리드": {
      "src": "/images/spots/doha-b4d55b45.jpg",
      "alt": "타리드",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Munvar.shaik",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:LambTharid1.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "하리스": {
      "src": "/images/spots/doha-food-1.jpg",
      "alt": "하리스",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Krista",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Al_fanar_harees_(7797136886).jpg",
        "license": "CC BY 2.0"
      }
    }
  },
  "dubai": {
    "두바이 몰·두바이 분수": {
      "src": "/images/spots/dubai-8dc8d952.jpg",
      "alt": "두바이 몰·두바이 분수",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Nealt",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Dubai_Fountain_7.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "루카이맛": {
      "src": "/images/spots/dubai-caefa9dd.jpg",
      "alt": "루카이맛",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Benreis",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Lokma_Galata_Bridge.JPG",
        "license": "CC BY 3.0"
      }
    },
    "부르즈 칼리파": {
      "src": "/images/spots/dubai-spot-1.jpg",
      "alt": "부르즈 칼리파",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "imran shahabuddin",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Burj_Khalifa_(worlds_tallest_building)_and_the_Dubai_skyline_(25781049892).jpg",
        "license": "CC BY 2.0"
      }
    },
    "사막 사파리": {
      "src": "/images/spots/dubai-48f5f4dc.jpg",
      "alt": "사막 사파리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Heba Hashem",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Dubai_Desert_Safari.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "샤와르마": {
      "src": "/images/spots/dubai-0122dbbb.jpg",
      "alt": "샤와르마",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Vera Yu and David Li",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Shawarma-sandwich-01.jpg",
        "license": "CC BY 2.0"
      }
    },
    "알 마크부스": {
      "src": "/images/spots/dubai-98eabd7d.jpg",
      "alt": "알 마크부스",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Miansari66",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Machboos_(cropped).JPG",
        "license": "CC0"
      }
    },
    "알 파히디 역사지구": {
      "src": "/images/spots/dubai-9d86ff60.jpg",
      "alt": "알 파히디 역사지구",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Diego Delso",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Camello_y_campamento,_Al_Bastakiya,_Dubai,_2009-11-23,_DD_8878.jpg",
        "license": "CC BY-SA 3.0"
      }
    }
  },
  "dubrovnik": {
    "먹물 리소토": {
      "src": "/images/spots/dubrovnik-38fb5735.jpg",
      "alt": "먹물 리소토",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Micaela &amp; Massimo",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Risotto_al_nero_di_seppia.jpg",
        "license": "CC BY 2.0"
      }
    },
    "로자타": {
      "src": "/images/spots/dubrovnik-7f0e64a5.jpg",
      "alt": "로자타",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Cary Bass",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Homemade_Flan.jpg",
        "license": "CC BY-SA 2.5"
      }
    },
    "두브로브니크 성벽": {
      "src": "/images/spots/dubrovnik-c874bbe1.jpg",
      "alt": "두브로브니크 성벽",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Bernard Gagnon",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:City_walls_of_Dubrovnik_05.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "스트라둔": {
      "src": "/images/spots/dubrovnik-55e26892.jpg",
      "alt": "스트라둔",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "László Szalai (Beyond silence)",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Main_street-Dubrovnik-1.jpg",
        "license": "Public domain"
      }
    },
    "스르지산 케이블카": {
      "src": "/images/spots/dubrovnik-a742b67c.jpg",
      "alt": "스르지산 케이블카",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Dennis G. Jarvis",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Croatia-01758_-_Dubrovnik_Cable_Car_(10090511243).jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "로크룸섬": {
      "src": "/images/spots/dubrovnik-7dbb0f0b.jpg",
      "alt": "로크룸섬",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Pudelek (Marcin Szala)",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Lokrum_-_former_abbey.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "페카": {
      "src": "/images/spots/dubrovnik-af51975d.jpg",
      "alt": "페카",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Ancula (Robert Belingar)",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Dutch_oven_ispod_peke_2.jpg",
        "license": "CC BY-SA 3.0"
      }
    }
  },
  "edinburgh": {
    "해기스": {
      "src": "/images/spots/edinburgh-bd7d98fb.jpg",
      "alt": "해기스",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Biology Big Brother",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Haggis_neeps_and_tatties.jpg",
        "license": "CC BY 2.0"
      }
    },
    "스카치 위스키": {
      "src": "/images/spots/edinburgh-d4df7c0b.jpg",
      "alt": "스카치 위스키",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "JIP",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Macallan_Amber_Scotch_whisky.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "쇼트브레드": {
      "src": "/images/spots/edinburgh-9c91448c.jpg",
      "alt": "쇼트브레드",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "User:Dave souza",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Shortbread_fingers.jpg",
        "license": "CC BY-SA 2.5"
      }
    },
    "에든버러성": {
      "src": "/images/spots/edinburgh-93c83e3a.jpg",
      "alt": "에든버러성",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Daniel Kraft",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Edinburgh_Castle_from_Esplanade_20211019.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "로열 마일": {
      "src": "/images/spots/edinburgh-490ca7a3.jpg",
      "alt": "로열 마일",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Lirazelf",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Street_performer,_Royal_Mile,_Edinburgh.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "아서스 시트": {
      "src": "/images/spots/edinburgh-3c1640aa.jpg",
      "alt": "아서스 시트",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "David Monniaux",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Edinburgh_Arthur_Seat_dsc06165.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "칼턴 힐": {
      "src": "/images/spots/edinburgh-c0eeb49e.jpg",
      "alt": "칼턴 힐",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Saffron Blaze",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Edinburgh_Calton_Hill.jpg",
        "license": "CC BY 3.0"
      }
    }
  },
  "florence": {
    "두오모": {
      "src": "/images/spots/florence-d6eb3309.jpg",
      "alt": "두오모",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Dllu",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Florence_Cathedral_seen_from_Piazzale_Michelangelo_night_dllu.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "람프레도토": {
      "src": "/images/spots/florence-41a9a6d1-v2.jpg",
      "alt": "람프레도토",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "William Held",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Lampredotto_Sandwich.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "리볼리타": {
      "src": "/images/spots/florence-f426ab17.jpg",
      "alt": "리볼리타",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Ta4e Negodue",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Ribollita_Siena.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "미켈란젤로 광장": {
      "src": "/images/spots/florence-b6cbdb7d.jpg",
      "alt": "미켈란젤로 광장",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Diego Delso",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Vista_de_Florencia_desde_Piazzale_Michelangelo,_Italia,_2022-09-18,_DD_212-214_HDR.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "베키오 다리": {
      "src": "/images/spots/florence-27390e9a.jpg",
      "alt": "베키오 다리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Martin Falbisoner",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Fireworks_over_Ponte_Vecchio_2.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "비스테카 알라 피오렌티나": {
      "src": "/images/spots/florence-food-1.jpg",
      "alt": "비스테카 알라 피오렌티나",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "mike packard",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Bistecca_alla_fiorentina-01.jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "우피치 미술관": {
      "src": "/images/spots/florence-0a0f8e3a.jpg",
      "alt": "우피치 미술관",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Arek N.",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Florence,_Italy_-_panoramio_(125).jpg",
        "license": "CC BY-SA 3.0"
      }
    }
  },
  "fukuoka": {
    "나카스 야타이": {
      "src": "/images/spots/fukuoka-beb76a65.jpg",
      "alt": "나카스 야타이",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Tomomarusan",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Yomise(Yatai).JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "다자이후 텐만구": {
      "src": "/images/spots/fukuoka-9c812526.jpg",
      "alt": "다자이후 텐만구",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jakub Hałun",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:20100719_Dazaifu_Tenmangu_Shrine_3328.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "멘타이코": {
      "src": "/images/spots/fukuoka-147ca4f8.jpg",
      "alt": "멘타이코",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "맛객",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Myeongnanjeot_(pollock_roe)_4.jpg",
        "license": "CC BY 2.5"
      }
    },
    "모모치 해변": {
      "src": "/images/spots/fukuoka-spot-4.jpg",
      "alt": "모모치 해변",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Hirho",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Seaside_Momochi_Seaside_Park_Jigy%C5%8Dhama_Ch%C5%AB%C5%8D-ku_Momochihama_Sawara-ku_Fukuoka_City_20221225.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "모츠나베": {
      "src": "/images/spots/fukuoka-food-2.jpg",
      "alt": "모츠나베",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "w:ja:利用者:Hykw-a4",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Motsunabe.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "오호리 공원": {
      "src": "/images/spots/fukuoka-72e4662c.jpg",
      "alt": "오호리 공원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Hirho",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:West_Childrens_Playground_Acorn_Park_%C5%8Chori-k%C5%8Den_Ch%C5%AB%C5%8D-ku_Fukuoka_City_20221017.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "하카타 돈코츠 라멘": {
      "src": "/images/spots/fukuoka-c3c799e0.jpg",
      "alt": "하카타 돈코츠 라멘",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "No machine-readable author provided. Schellack assumed (b…",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Tonkotsu_ramen.JPG",
        "license": "Public domain"
      }
    }
  },
  "guam": {
    "남부 해안 드라이브": {
      "src": "/images/spots/guam-fc03358f.jpg",
      "alt": "남부 해안 드라이브",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Daderot",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Umatac_coast,_Guam_-_DSC00956.JPG",
        "license": "CC0"
      }
    },
    "레드라이스": {
      "src": "/images/spots/guam-e5e08618.jpg",
      "alt": "레드라이스",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Janine from South Korea, United States",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:-guam_-food_-delicious_(45618633435)_(cropped).jpg",
        "license": "CC BY 2.0"
      }
    },
    "사랑의 절벽": {
      "src": "/images/spots/guam-4eaf72e1.jpg",
      "alt": "사랑의 절벽",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Abasaa",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Two_Lovers_Point_from_Tumon_Bay.JPG",
        "license": "Public domain"
      }
    },
    "차모로 바비큐": {
      "src": "/images/spots/guam-9a3c3b8b.jpg",
      "alt": "차모로 바비큐",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "AMAPO",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Laredo_Grill.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "켈라구엔": {
      "src": "/images/spots/guam-e42068c8.jpg",
      "alt": "켈라구엔",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "photosbybonbon671",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Kelaguen_1534_(14529937155).jpg",
        "license": "CC BY 2.0"
      }
    },
    "투몬 비치": {
      "src": "/images/spots/guam-927deace.jpg",
      "alt": "투몬 비치",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Abasaa",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Tumon_Bay.JPG",
        "license": "Public domain"
      }
    },
    "투몬 쇼핑 거리": {
      "src": "/images/spots/guam-523c3906-v3.jpg",
      "alt": "투몬 쇼핑 거리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Daniel Ramirez from Honolulu, USA",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Shopping_in_Guam_(49255435136).jpg",
        "license": "CC BY 2.0"
      }
    }
  },
  "guilin": {
    "구이린 미펀": {
      "src": "/images/spots/guilin-41c37034.jpg",
      "alt": "구이린 미펀",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Popo le Chien",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Guilin_mifan.jpg",
        "license": "CC0"
      }
    },
    "맥주 생선": {
      "src": "/images/spots/guilin-e924b557.jpg",
      "alt": "맥주 생선",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Filipe Fortes from United States",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Pijiu_Yu_(Beer_fish)_(253141965).jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "유차": {
      "src": "/images/spots/guilin-77d13649.jpg",
      "alt": "유차",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Klemhao",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Youcha_of_Sanjiang_%E4%B8%89%E6%B1%9F%E6%B2%B9%E8%8C%B6.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "리강": {
      "src": "/images/spots/guilin-7be65b0c.jpg",
      "alt": "리강",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Halaston",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Rzeka_Li.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "양숴 서가": {
      "src": "/images/spots/guilin-13443cc6.jpg",
      "alt": "양숴 서가",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "HALUK COMERTEL",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:West_Street_-Yangshuo-Guilin_-_China_-_panoramio.jpg",
        "license": "CC BY 3.0"
      }
    },
    "상비산": {
      "src": "/images/spots/guilin-84356128.jpg",
      "alt": "상비산",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Sevgonlernassau",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Elephant_Trunk_Hill,_2018.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "노적암": {
      "src": "/images/spots/guilin-39d1aa96.jpg",
      "alt": "노적암",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "xiquinhosilva",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Reed_Flute_Cave_89061-Guilin_(44264255644).jpg",
        "license": "CC BY 2.0"
      }
    }
  },
  "hanoi": {
    "문묘": {
      "src": "/images/spots/hanoi-704cbfe7.jpg",
      "alt": "문묘",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jakub Hałun",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Main_gate_of_the_Temple_of_Literature,_Hanoi,_Vietnam,_20240123_0929_3068.jpg",
        "license": "CC BY 4.0"
      }
    },
    "분짜": {
      "src": "/images/spots/hanoi-food-2.jpg",
      "alt": "분짜",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "tuhang",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Bun_cha.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "쌀국수(퍼)": {
      "src": "/images/spots/hanoi-1c2e14b2.jpg",
      "alt": "쌀국수(퍼)",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "SerraKnightz",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Bowl_of_Meatball_pho.jpg",
        "license": "CC BY 4.0"
      }
    },
    "에그커피": {
      "src": "/images/spots/hanoi-food-3.jpg",
      "alt": "에그커피",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Migle",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Vietnamese_Egg_Coffee_(8704422450).jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "하노이 구시가지": {
      "src": "/images/spots/hanoi-ab44ebb3.jpg",
      "alt": "하노이 구시가지",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jakub Hałun",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Old_Quarter_market,_Hanoi,_Vietnam,_20240204_1810_5887.jpg",
        "license": "CC BY 4.0"
      }
    },
    "하롱베이": {
      "src": "/images/spots/hanoi-dd1e2989.jpg",
      "alt": "하롱베이",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Shyamal",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Ha_Long_Bay_24.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "호안끼엠 호수": {
      "src": "/images/spots/hanoi-spot-1.jpg",
      "alt": "호안끼엠 호수",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "vi:User:DHN",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Th%C3%A1p_R%C3%B9a_3.jpg",
        "license": "CC BY-SA 3.0"
      }
    }
  },
  "harbin": {
    "궈바오러우": {
      "src": "/images/spots/harbin-bdb89a11.jpg",
      "alt": "궈바오러우",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "UjuiUjuMandan",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:%E6%B8%85%E7%9C%9F%E9%94%85%E5%8C%85%E8%82%89.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "하얼빈 훙창": {
      "src": "/images/spots/harbin-82685aac.jpg",
      "alt": "하얼빈 훙창",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Quercus acuta",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Red_sausage_-_MARUDAI_FOOD.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "하얼빈 빙설대세계": {
      "src": "/images/spots/harbin-4d89df51.jpg",
      "alt": "하얼빈 빙설대세계",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Original uploader was LiYan at zh.wikipedia",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Harbin_Ice_Festival.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "중앙대가": {
      "src": "/images/spots/harbin-4f16631e.jpg",
      "alt": "중앙대가",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "N509FZ",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Central_Street_at_West_13th_St_(20230721112501).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "성 소피아 성당": {
      "src": "/images/spots/harbin-6d7cfbbd.jpg",
      "alt": "성 소피아 성당",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jonashtand",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:201907_Saint_Sophia_Cathedral,_Harbin_under_renovation.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "안중근 의사 기념관": {
      "src": "/images/spots/harbin-cc8ca1e8.jpg",
      "alt": "안중근 의사 기념관",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "EditQ",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:An_Jung-geun_Memorial_Hall,_Harbin_6.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "마디얼 아이스크림": {
      "src": "/images/spots/harbin-c029641a.jpg",
      "alt": "마디얼 아이스크림",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "闫恩铭 / Enming Yan",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Central_Street_(Zhongyang_Dajie),_Harbin_7_Modern_(Madie%27er)_ice_scream.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "hiroshima": {
    "굴 요리": {
      "src": "/images/spots/hiroshima-33a8e241.jpg",
      "alt": "굴 요리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Daderot",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Grilled_oysters_-_Food_in_Miyajima_-_DSC02187.JPG",
        "license": "Public domain"
      }
    },
    "미센": {
      "src": "/images/spots/hiroshima-a78ac2a8.jpg",
      "alt": "미센",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "As6022014",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Mt.Misen.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "아나고메시": {
      "src": "/images/spots/hiroshima-7a960607.jpg",
      "alt": "아나고메시",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "NY066",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Anagomeshi_Hiroshima_Miyajima.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "원폭 돔·평화기념공원": {
      "src": "/images/spots/hiroshima-5e000d80.jpg",
      "alt": "원폭 돔·평화기념공원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Oilstreet",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Genbaku_Dome04-r.JPG",
        "license": "CC BY 2.5"
      }
    },
    "이쓰쿠시마 신사": {
      "src": "/images/spots/hiroshima-spot-1.jpg",
      "alt": "이쓰쿠시마 신사",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "東京太郎",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:201201-TaroTokyo-Itsukushima-DSC08992.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "히로시마성·슈케이엔": {
      "src": "/images/spots/hiroshima-40ed29e7.jpg",
      "alt": "히로시마성·슈케이엔",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "DXR",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Keep_tower,_Hiroshima_Castle,_Southwest_remote_view_20190417_1.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "히로시마풍 오코노미야키": {
      "src": "/images/spots/hiroshima-43f67222.jpg",
      "alt": "히로시마풍 오코노미야키",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Ajay Suresh from New York, NY, USA",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Hiroshima-Style_Okonomiyaki_(40283556800).jpg",
        "license": "CC BY 2.0"
      }
    }
  },
  "hochiminh": {
    "껌땀": {
      "src": "/images/spots/hochiminh-35ba94cd.jpg",
      "alt": "껌땀",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Christopher Crouzet",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:C%C6%A1m_T%E1%BA%A5m,_Da_Nang,_Vietnam.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "메콩 델타": {
      "src": "/images/spots/hochiminh-d1b6cae8.jpg",
      "alt": "메콩 델타",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Christophe95",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Cai_Rang_Floating_Market_1.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "반미": {
      "src": "/images/spots/hochiminh-1e8a13fe.jpg",
      "alt": "반미",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Andrea Nguyen",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Viet_McRib_Banh_Mi.jpg",
        "license": "CC BY 2.0"
      }
    },
    "반쎄오": {
      "src": "/images/spots/hochiminh-food-3.jpg",
      "alt": "반쎄오",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Flickr user: freshcrackedpepper https://www.flickr.com/pe…",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Banh_Xeo,_Eden_Center.jpg",
        "license": "CC BY 2.0"
      }
    },
    "벤탄 시장": {
      "src": "/images/spots/hochiminh-spot-1.jpg",
      "alt": "벤탄 시장",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Riza",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Ben_Thanh_market_2.jpg",
        "license": "CC BY 2.0"
      }
    },
    "사이공 중앙우체국": {
      "src": "/images/spots/hochiminh-62644f5d-v3.jpg",
      "alt": "사이공 중앙우체국",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Steffen Schmitz (more photos)",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Ho_Chi_Minh_City,_Central_Post_Office,_2020-01_CN-01.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "통일궁": {
      "src": "/images/spots/hochiminh-bf4508b2.jpg",
      "alt": "통일궁",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Matti Blume",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Independence_Palace,_Ho_Chi_Minh_(LRM_20230823_093633).jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "hongkong": {
    "딤섬": {
      "src": "/images/spots/hongkong-c84dad8d.jpg",
      "alt": "딤섬",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "afterdog",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Dim_Sum_Breakfast.jpg",
        "license": "CC0"
      }
    },
    "몽콕": {
      "src": "/images/spots/hongkong-spot-4.jpg",
      "alt": "몽콕",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "WiNG",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:HK_Mong_Kok_view2008.jpg",
        "license": "CC BY 3.0"
      }
    },
    "빅토리아 피크": {
      "src": "/images/spots/hongkong-spot-1.jpg",
      "alt": "빅토리아 피크",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Daniel Case",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:High_West_and_Victoria_Peak_from_Victoria_Gap_(crop1).jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "스타페리": {
      "src": "/images/spots/hongkong-spot-3.jpg",
      "alt": "스타페리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "mailer_diablo",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Hkstarferry.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "에그타르트": {
      "src": "/images/spots/hongkong-4c4a9232.jpg",
      "alt": "에그타르트",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Donatingpictures",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Custard%2BEgg%2BTarts%2B-%2BHong%2BKong.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "완탕면": {
      "src": "/images/spots/hongkong-d122e1a8.jpg",
      "alt": "완탕면",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Gadium irggvbobjv",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E7%9A%87%E5%90%8E%E5%A4%A7%E9%81%93%E4%B8%AD_303_Queen%27s_Road_Central_%E6%AC%8A%E8%A8%98%E9%9B%B2%E5%90%9E%E9%BA%B5_Wonton_noodle_soup_shop_June_2020_SS2_10.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "침사추이 해안 산책로": {
      "src": "/images/spots/hongkong-e3b86e80.jpg",
      "alt": "침사추이 해안 산책로",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "CEphoto, Uwe Aranas",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Hong_Kong_China_Avenue-of-stars-02.jpg",
        "license": "CC BY-SA 3.0"
      }
    }
  },
  "honolulu": {
    "노스쇼어": {
      "src": "/images/spots/honolulu-spot-14641cc1.jpg",
      "alt": "노스쇼어",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "André Fleckenstein",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Surfer_on_North_Shore,_O%C2%B4ahu,_Hawaii.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "다이아몬드 헤드": {
      "src": "/images/spots/honolulu-d019b412.jpg",
      "alt": "다이아몬드 헤드",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "mar1865",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Diamond_Head_Hawaii_From_Round_Top_Rd.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "로코모코": {
      "src": "/images/spots/honolulu-f515a2ba.jpg",
      "alt": "로코모코",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "California Cow from Seattle, USA",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Loco_moco_(32605169782).jpg",
        "license": "CC BY 2.0"
      }
    },
    "말라사다": {
      "src": "/images/spots/honolulu-cd703061.jpg",
      "alt": "말라사다",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Chedlund808",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Hugeassmalassada.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "와이키키 해변": {
      "src": "/images/spots/honolulu-6dd97d56.jpg",
      "alt": "와이키키 해변",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Pickle the cool",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:City_of_Waikiki_view.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "포케": {
      "src": "/images/spots/honolulu-food-1.jpg",
      "alt": "포케",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Openmalware.exe",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Ahi_tuna_Poke.jpeg",
        "license": "CC BY-SA 4.0"
      }
    },
    "하나우마 베이": {
      "src": "/images/spots/honolulu-c4493bfb.jpg",
      "alt": "하나우마 베이",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "ErgoSum88",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Hanauma_Bay.JPG",
        "license": "Public domain"
      }
    }
  },
  "interlaken": {
    "라우터브루넨 계곡": {
      "src": "/images/spots/interlaken-spot-2.jpg",
      "alt": "라우터브루넨 계곡",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Halsteadk (talk)",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Lauterbrunnen_valley_in_summer.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "라클렛": {
      "src": "/images/spots/interlaken-2293c0fd.jpg",
      "alt": "라클렛",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "BBCLCD",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Blaue_St._Galler_5.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "뢰스티": {
      "src": "/images/spots/interlaken-857d3b1e.jpg",
      "alt": "뢰스티",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Poupou l'quourouce",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:R%C3%B6sti_auf_blauem_Teller.jpg",
        "license": "CC BY 4.0"
      }
    },
    "브리엔츠 호수": {
      "src": "/images/spots/interlaken-29350870.jpg",
      "alt": "브리엔츠 호수",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Kabelleger / David Gubler (http://www.bahnbilder.ch)",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:ZB_Interregio_mit_HGe_101_bei_Niederried.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "융프라우요흐": {
      "src": "/images/spots/interlaken-3182fec4.jpg",
      "alt": "융프라우요흐",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Gianluca Miscione",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Jungfreijoch.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "퐁뒤": {
      "src": "/images/spots/interlaken-food-1.jpg",
      "alt": "퐁뒤",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "JHG (Julien29)",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Swiss_fondue_2.jpg",
        "license": "Public domain"
      }
    },
    "하더쿨름": {
      "src": "/images/spots/interlaken-a7795e59.jpg",
      "alt": "하더쿨름",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Giles Laurent",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:14_Harder_Kulm_Lac_Thoune_Photo_by_Giles_Laurent.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "istanbul": {
    "그랜드 바자르": {
      "src": "/images/spots/istanbul-e34431b8.jpg",
      "alt": "그랜드 바자르",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Slyronit",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Grand_Bazaar,_Istanbul_2.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "바클라바": {
      "src": "/images/spots/istanbul-f44d5e12.jpg",
      "alt": "바클라바",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Kultigin",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Baklava_-_Turkish_special,_80-ply.JPEG",
        "license": "Public domain"
      }
    },
    "발릭 에크멕": {
      "src": "/images/spots/istanbul-78437ba4.jpg",
      "alt": "발릭 에크멕",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "User: (WT-shared) Shoestring at wts wikivoyage",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Fish_sandwich,_Istanbul,_Turkey.JPG",
        "license": "CC BY-SA 4.0"
      }
    },
    "보스포루스 페리": {
      "src": "/images/spots/istanbul-89be0256.jpg",
      "alt": "보스포루스 페리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Matti Blume",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Bosphorus,_Istanbul_(P1100293).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "아야소피아": {
      "src": "/images/spots/istanbul-e213b73a.jpg",
      "alt": "아야소피아",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Arild Vågen",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Hagia_Sophia_Mars_2013.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "케밥": {
      "src": "/images/spots/istanbul-ec05fa14.jpg",
      "alt": "케밥",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Unknown",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:D%C3%B6ner_kebab_slicing.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "톱카프 궁전": {
      "src": "/images/spots/istanbul-a6579f82.jpg",
      "alt": "톱카프 궁전",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Slyronit",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Topkapi_Palace_3.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "kagoshima": {
    "사쿠라지마": {
      "src": "/images/spots/kagoshima-0d996097.jpg",
      "alt": "사쿠라지마",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "TANAKA Juuyoh (talk)",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sakurajima55.jpg",
        "license": "CC BY 3.0"
      }
    },
    "센간엔": {
      "src": "/images/spots/kagoshima-ca8bf385.jpg",
      "alt": "센간엔",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "STA3816",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sengan-en2.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "시로야마 전망대": {
      "src": "/images/spots/kagoshima-5ade80e4.jpg",
      "alt": "시로야마 전망대",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "z tanuki",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sakurajima_from_Shiroyama_observatory_,_%E5%9F%8E%E5%B1%B1%E5%B1%95%E6%9C%9B%E5%8F%B0%E3%81%8B%E3%82%89%E8%A6%8B%E3%81%9F%E6%A1%9C%E5%B3%B6_-_panoramio_(1).jpg",
        "license": "CC BY 3.0"
      }
    },
    "시로쿠마": {
      "src": "/images/spots/kagoshima-d2d1d9e7.jpg",
      "alt": "시로쿠마",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "そらみみ",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Kakigori_%22Shirokuma%22_of_Temmonkan_Mujaki_Restaurant.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "사쓰마아게": {
      "src": "/images/spots/kagoshima-502dc6e3.jpg",
      "alt": "사쓰마아게",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Sakurai Midori",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Satsuma_age_Kagoshima.JPG",
        "license": "CC BY 2.5"
      }
    },
    "이부스키 온천": {
      "src": "/images/spots/kagoshima-a350d23b.jpg",
      "alt": "이부스키 온천",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Takasunrise0921",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sunamushi-wide.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "가고시마 흑돼지": {
      "src": "/images/spots/kagoshima-aeb85e6a.jpg",
      "alt": "가고시마 흑돼지",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "T.Tseng",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Grilled_kurobuta_pork_belly_01.jpg",
        "license": "CC BY 2.0"
      }
    }
  },
  "kaohsiung": {
    "렌츠탄 용호탑": {
      "src": "/images/spots/kaohsiung-587d1f46.jpg",
      "alt": "렌츠탄 용호탑",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Bernard Gagnon",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Dragon_and_Tiger_Pagodas_02.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "메이리다오역": {
      "src": "/images/spots/kaohsiung-spot-4.jpg",
      "alt": "메이리다오역",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "MiNe (sfmine79) Camera location22° 37′ 50.56″ N, 120° 18′…",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:KMRT_Formosa_Boulevard_Station_14.jpg",
        "license": "CC BY 2.0"
      }
    },
    "보얼예술특구": {
      "src": "/images/spots/kaohsiung-b23c1621.jpg",
      "alt": "보얼예술특구",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "ABOVE THE SKY",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:The_Pier-2_Art_Center_2020070902.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "야시장 먹거리": {
      "src": "/images/spots/kaohsiung-2befd28d.jpg",
      "alt": "야시장 먹거리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Henry M. Trotter",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Liouho-Night-Market-Kaohsiung.jpg",
        "license": "Public domain"
      }
    },
    "치진섬": {
      "src": "/images/spots/kaohsiung-daec61d9.jpg",
      "alt": "치진섬",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "CEphoto, Uwe Aranas",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Kaohsiung_Taiwan_Cihou-Presbiterian-Church-02.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "치진섬 해산물": {
      "src": "/images/spots/kaohsiung-5edfbbfa-v2.jpg",
      "alt": "치진섬 해산물",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "DINO-paladin",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Scallops_in_steamers.jpg",
        "license": "CC0"
      }
    },
    "파파야 우유": {
      "src": "/images/spots/kaohsiung-food-1.jpg",
      "alt": "파파야 우유",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "bryan... from Taipei, Taiwan",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Food_%E6%9C%A8%E7%93%9C%E7%89%9B%E5%A5%B6,_%E5%93%88%E5%AF%86%E7%93%9C%E7%89%9B%E5%A5%B6,_%E5%85%89%E8%8F%AF%E6%9C%A8%E7%93%9C%E7%89%9B%E5%A5%B6%E5%A4%A7%E7%8E%8B,_%E5%85%89%E8%8F%AF%E5%A4%9C%E5%B8%82,_%E9%AB%98%E9%9B%84_(15747947605).jpg",
        "license": "CC BY-SA 2.0"
      }
    }
  },
  "kobe": {
    "고베규": {
      "src": "/images/spots/kobe-675deea2-v2.jpg",
      "alt": "고베규",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "sailko",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Kobe_steak_preparation,_in_kobe,_01.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "기타노 이진칸": {
      "src": "/images/spots/kobe-a447aa92.jpg",
      "alt": "기타노 이진칸",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "そらみみ",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Flowers_of_plumbago_auriculata_and_lagerstroemia_indica_in_Kitano-cho,_Kobe.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "롯코산": {
      "src": "/images/spots/kobe-4fa7e80c.jpg",
      "alt": "롯코산",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Laitr Keiows",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Night_view_of_Rokk%C5%8D_Island_and_Higashinada-ku,_Kobe,_Japan.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "메리켄 파크·포트타워": {
      "src": "/images/spots/kobe-e3b982d0.jpg",
      "alt": "메리켄 파크·포트타워",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "加茂川の民",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Kobe_Port_Tower.png",
        "license": "CC0"
      }
    },
    "부타만": {
      "src": "/images/spots/kobe-0518742b.jpg",
      "alt": "부타만",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Francesc Fort",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Empanadilles_xineses_(1).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "소바메시": {
      "src": "/images/spots/kobe-b355dbcc.jpg",
      "alt": "소바메시",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Masayuki (Yuki) Kawagishi from Tokyo, Japan",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sobameshi_(8697338872).jpg",
        "license": "CC BY 2.0"
      }
    },
    "하버랜드": {
      "src": "/images/spots/kobe-8c169de1-v3.jpg",
      "alt": "하버랜드",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "DVMG",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:MOSAIC,_Kobe_Harborland_-_panoramio_(5).jpg",
        "license": "CC BY 3.0"
      }
    }
  },
  "kotakinabalu": {
    "나시 르막": {
      "src": "/images/spots/kotakinabalu-food-2.jpg",
      "alt": "나시 르막",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Craig",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Nasi_lemak_basic.jpg",
        "license": "CC BY 3.0"
      }
    },
    "사바 해산물": {
      "src": "/images/spots/kotakinabalu-b7381bb5-v2.jpg",
      "alt": "사바 해산물",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Gunawan Kartapranata",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Nasi_Lemak_Sambal_Cumi_in_Indonesia_3.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "응아우 미엔": {
      "src": "/images/spots/kotakinabalu-ef7ee784.jpg",
      "alt": "응아우 미엔",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jason Thien from Kampar, Malaysia",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Malaysian_breakfast.jpg",
        "license": "CC BY 2.0"
      }
    },
    "코타키나발루 시티 모스크": {
      "src": "/images/spots/kotakinabalu-0cf63ccc.jpg",
      "alt": "코타키나발루 시티 모스크",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "CEphoto, Uwe Aranas",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:KotaKinabalu_Sabah_CityMosque-08.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "키나발루 국립공원": {
      "src": "/images/spots/kotakinabalu-6a4f7313.jpg",
      "alt": "키나발루 국립공원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "kallerna",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Kinabalu_Sabah_Borneo_Kampong_Kundasang_panorama_2.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "탄중아루 해변": {
      "src": "/images/spots/kotakinabalu-92e264be.jpg",
      "alt": "탄중아루 해변",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "WorldTravleerAndPhotoTaker",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Tanjung_Aru_Beach.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "툰쿠 압둘 라만 해양공원": {
      "src": "/images/spots/kotakinabalu-0789c0a4.jpg",
      "alt": "툰쿠 압둘 라만 해양공원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Flanegan",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:KKseaisland.jpg",
        "license": "CC BY 3.0"
      }
    }
  },
  "krabi": {
    "똠얌꿍": {
      "src": "/images/spots/krabi-a4be382c.jpg",
      "alt": "똠얌꿍",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Andy Li",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Tom_Yum_Goong_Noodle_Soup_-_Nok_Nok_Kitchen_at_The_Cow_2024-03-28.jpg",
        "license": "CC0"
      }
    },
    "마싸만 커리": {
      "src": "/images/spots/krabi-8b5ea367.jpg",
      "alt": "마싸만 커리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Vee Satayamas",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Massaman_curry,_Bang_Kapi,_Bangkok.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "카놈찐": {
      "src": "/images/spots/krabi-4c3f6ecf.jpg",
      "alt": "카놈찐",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Takeaway",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:2017_0426_Khanom_chin_nam_ya_Ayutthaya_market_02.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "라일레이 비치": {
      "src": "/images/spots/krabi-ee2a0471.jpg",
      "alt": "라일레이 비치",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "kallerna",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Railay_Beach_5.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "피피섬": {
      "src": "/images/spots/krabi-2a346631.jpg",
      "alt": "피피섬",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Diego Delso",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Isla_Phi_Phi_Lay,_Tailandia,_2013-08-19,_DD_04.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "아오낭 비치": {
      "src": "/images/spots/krabi-125763d2.jpg",
      "alt": "아오낭 비치",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "kallerna",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Ao_Nang_beach_panorama_3.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "왓 탐 쓰아": {
      "src": "/images/spots/krabi-7080b8d9.jpg",
      "alt": "왓 탐 쓰아",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Stefan Fussan",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Krabi_-_Wat_Tham_Suea_-_0100.jpg",
        "license": "CC BY-SA 3.0"
      }
    }
  },
  "kualalumpur": {
    "나시르막": {
      "src": "/images/spots/kualalumpur-food-1.jpg",
      "alt": "나시르막",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Craig",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Nasi_lemak_basic.jpg",
        "license": "CC BY 3.0"
      }
    },
    "락사": {
      "src": "/images/spots/kualalumpur-69bbd47c.jpg",
      "alt": "락사",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Chris Olszewski",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Thai_laksa_dish_at_Yim_Thai_Yeronga,_Queensland.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "메르데카 광장": {
      "src": "/images/spots/kualalumpur-spot-4.jpg",
      "alt": "메르데카 광장",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "StagiaireMGIMO",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Merdeka_Kuala_Lumpur.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "바투 동굴": {
      "src": "/images/spots/kualalumpur-fbb56488.jpg",
      "alt": "바투 동굴",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Chainwit.",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Batu_Caves_stairs_2022-05.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "부킷 빈탕": {
      "src": "/images/spots/kualalumpur-cdf0b363.jpg",
      "alt": "부킷 빈탕",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Renek78",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:View_from_Lot_10_-_Forest_in_the_City_to_Bukti_Bintang_junction_1.jpg",
        "license": "CC0"
      }
    },
    "사테": {
      "src": "/images/spots/kualalumpur-ae55911b.jpg",
      "alt": "사테",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Gunawan Kartapranata",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sate_Udang.JPG",
        "license": "CC BY-SA 4.0"
      }
    },
    "페트로나스 트윈타워": {
      "src": "/images/spots/kualalumpur-36967e52.jpg",
      "alt": "페트로나스 트윈타워",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Dcubillas",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Petronas_Towers_at_Night_-_from_the_base_upwards.jpg",
        "license": "CC BY-SA 3.0"
      }
    }
  },
  "kyoto": {
    "금각사": {
      "src": "/images/spots/kyoto-0fdb8af9.jpg",
      "alt": "금각사",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Nacaru",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Golden_Pavilion_Kinkaku-ji_water_mirror_2024.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "기요미즈데라": {
      "src": "/images/spots/kyoto-d2316ea7.jpg",
      "alt": "기요미즈데라",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Martin Falbisoner",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Kiyomizu-dera,_Kyoto,_November_2016_-01.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "말차 디저트": {
      "src": "/images/spots/kyoto-1a8eb859.jpg",
      "alt": "말차 디저트",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Japanit matcha",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Matcha_ice_cream_shiratama.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "아라시야마": {
      "src": "/images/spots/kyoto-e0cd4770.jpg",
      "alt": "아라시야마",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "lumoplank",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Arashiyama,_Part_II_-_Arashiyama7534.jpg",
        "license": "CC0"
      }
    },
    "오반자이": {
      "src": "/images/spots/kyoto-6aa2ca9f.jpg",
      "alt": "오반자이",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Nesnad",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Obanzai-kyotofood-2018-12-30.jpg",
        "license": "CC BY 4.0"
      }
    },
    "유도후": {
      "src": "/images/spots/kyoto-food-1.jpg",
      "alt": "유도후",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Joi Ito from Inbamura, Japan",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Yudofu_in_the_morning.jpg",
        "license": "CC BY 2.0"
      }
    },
    "후시미 이나리 신사": {
      "src": "/images/spots/kyoto-f77fc483.jpg",
      "alt": "후시미 이나리 신사",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Basile Morin",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Torii_path_with_lantern_at_Fushimi_Inari_Taisha_Shrine,_Kyoto,_Japan.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "langkawi": {
    "이칸 바카르": {
      "src": "/images/spots/langkawi-be098661.jpg",
      "alt": "이칸 바카르",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Gunawan Kartapranata",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Gurame_bakar_kecap_2.JPG",
        "license": "CC BY-SA 4.0"
      }
    },
    "나시 르막": {
      "src": "/images/spots/langkawi-28239365.jpg",
      "alt": "나시 르막",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "مانفی",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Nasi_lemak_joh.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "아삼 락사": {
      "src": "/images/spots/langkawi-b2c1756f.jpg",
      "alt": "아삼 락사",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Ardzun",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Asam_Laksa_at_KLCC_(2).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "랑카위 스카이브리지": {
      "src": "/images/spots/langkawi-78c29695.jpg",
      "alt": "랑카위 스카이브리지",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "CEphoto, Uwe Aranas",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Langkawi_Malaysia_Langkawi-Sky-Bridge-01.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "판타이 체낭": {
      "src": "/images/spots/langkawi-6db96552.jpg",
      "alt": "판타이 체낭",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "CyberTroopers",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Pantai_Cenang_3.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "킬림 지오포레스트 공원": {
      "src": "/images/spots/langkawi-68064755.jpg",
      "alt": "킬림 지오포레스트 공원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Leonardo0511",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Langkawi_Mangrove_Forest.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "독수리 광장": {
      "src": "/images/spots/langkawi-1bd7d176.jpg",
      "alt": "독수리 광장",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Ttt.Osakanman",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Eagle_square_at_Kuah_Langkawi.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "lasvegas": {
    "그랜드캐니언 투어": {
      "src": "/images/spots/lasvegas-9ce94fe5.jpg",
      "alt": "그랜드캐니언 투어",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Lennart Sikkema",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Canyon_River_Tree_(165872763).jpeg",
        "license": "CC BY 3.0"
      }
    },
    "라스베이거스 스트립": {
      "src": "/images/spots/lasvegas-3b05b7d9.jpg",
      "alt": "라스베이거스 스트립",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Mariordo (Mario Roberto Durán Ortiz)",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Las_Vegas_Strip_09_2017_4897.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "리조트 뷔페": {
      "src": "/images/spots/lasvegas-80ff64e4-v2.jpg",
      "alt": "리조트 뷔페",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "waketechcc",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:People_selecting_food_from_cookout_buffet.jpg",
        "license": "CC0"
      }
    },
    "벨라지오 분수 쇼": {
      "src": "/images/spots/lasvegas-63c802f0.jpg",
      "alt": "벨라지오 분수 쇼",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Shitij Bhargava",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Bellagio_Fountain_Show_(119298607).jpeg",
        "license": "CC BY 3.0"
      }
    },
    "스테이크하우스": {
      "src": "/images/spots/lasvegas-be903b2e.jpg",
      "alt": "스테이크하우스",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Socket0",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Ribeye_steak,_chips,_b%C3%A9arnaise_sauce.jpg",
        "license": "CC0"
      }
    },
    "인앤아웃 버거": {
      "src": "/images/spots/lasvegas-e93e9a67.jpg",
      "alt": "인앤아웃 버거",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Thank You (21 Millions+) views",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:In-N-Out_Burger_Double_Double_in_Fresno,_California.jpg",
        "license": "CC BY 2.0"
      }
    },
    "하이롤러 관람차": {
      "src": "/images/spots/lasvegas-1c4623bb.jpg",
      "alt": "하이롤러 관람차",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Roman Eugeniusz",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Downtown,_Las_Vegas,_NV,_USA_-_panoramio_(6).jpg",
        "license": "CC BY-SA 3.0"
      }
    }
  },
  "lisbon": {
    "28번 트램·알파마": {
      "src": "/images/spots/lisbon-504cbf0d.jpg",
      "alt": "28번 트램·알파마",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Paul Arps from The Netherlands",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Tram_28_in_Alfama_(Lissabon_2016)_(26029557541).jpg",
        "license": "CC BY 2.0"
      }
    },
    "바칼라우": {
      "src": "/images/spots/lisbon-7ef7d76e-v2.jpg",
      "alt": "바칼라우",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Fpenteado at en.wikipedia",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Bacalhau_a_Bras.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "벨렝 탑": {
      "src": "/images/spots/lisbon-704faded.jpg",
      "alt": "벨렝 탑",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Alvesgaspar",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Torre_Bel%C3%A9m_April_2009-4a.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "정어리 구이": {
      "src": "/images/spots/lisbon-ac9cbcf5.jpg",
      "alt": "정어리 구이",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "The Ogre",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sardinhas_assadas_e_acompanhamentos.JPG",
        "license": "CC BY-SA 4.0"
      }
    },
    "제로니무스 수도원": {
      "src": "/images/spots/lisbon-spot-1.jpg",
      "alt": "제로니무스 수도원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Holger Uwe Schmitt",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:1502_legte_K%C3%B6nig_Manuel_I._den_Grundstein_f%C3%BCr_das_Hieronymus_Kloster_in_Lissabon._06.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "코메르시우 광장": {
      "src": "/images/spots/lisbon-1f04159a.jpg",
      "alt": "코메르시우 광장",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Diego Delso",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Arco_Triunfal_da_Rua_Augusta,_Plaza_del_Comercio,_Lisboa,_Portugal,_2012-05-12,_DD_02.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "파스텔 드 나타": {
      "src": "/images/spots/lisbon-food-1.jpg",
      "alt": "파스텔 드 나타",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jeremy Thompson from Los Angeles, California",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Lisbon_(49219757738).jpg",
        "license": "CC BY 2.0"
      }
    }
  },
  "london": {
    "대영박물관": {
      "src": "/images/spots/london-spot-1.jpg",
      "alt": "대영박물관",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Ham",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:British_Museum_from_NE_2.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "애프터눈 티": {
      "src": "/images/spots/london-food-3.jpg",
      "alt": "애프터눈 티",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Peachyeung316",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Afternoon_meal_in_Tiffin.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "웨스트민스터": {
      "src": "/images/spots/london-af1f9124.jpg",
      "alt": "웨스트민스터",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "DaniKauf",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Westminster_palace.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "웨스트엔드": {
      "src": "/images/spots/london-4641d220.jpg",
      "alt": "웨스트엔드",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Pedro Szekely from Los Angeles, USA",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:London_(44761485915).jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "잉글리시 브렉퍼스트": {
      "src": "/images/spots/london-food-2.jpg",
      "alt": "잉글리시 브렉퍼스트",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jrv73",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Englishbreakfast.jpg",
        "license": "Public domain"
      }
    },
    "타워 브리지·런던탑": {
      "src": "/images/spots/london-84d5b48c.jpg",
      "alt": "타워 브리지·런던탑",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Martin Falbisoner",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Tower_Bridge_Lights.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "피시 앤 칩스": {
      "src": "/images/spots/london-food-1.jpg",
      "alt": "피시 앤 칩스",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Matthias Meckel",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Fish_and_chips_blackpool.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "losangeles": {
    "그리피스 천문대": {
      "src": "/images/spots/losangeles-43713e94.jpg",
      "alt": "그리피스 천문대",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Matthew Field",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Griffith_observatory_2006.jpg",
        "license": "CC BY 2.5"
      }
    },
    "산타모니카 피어": {
      "src": "/images/spots/losangeles-spot-3.jpg",
      "alt": "산타모니카 피어",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "web4camguy",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Santa_monica_pier_entrance_evening.jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "유니버설 스튜디오 할리우드": {
      "src": "/images/spots/losangeles-71ae6044.jpg",
      "alt": "유니버설 스튜디오 할리우드",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "CrispyCream27",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Universal_archway_2019.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "타코": {
      "src": "/images/spots/losangeles-food-1.jpg",
      "alt": "타코",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Larry Miller",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:001_Tacos_de_carnitas,_carne_asada_y_al_pastor.jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "한인타운 고기구이": {
      "src": "/images/spots/losangeles-56efddae.jpg",
      "alt": "한인타운 고기구이",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "kallerna",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Korean_BBQ_Seoul.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "할리우드": {
      "src": "/images/spots/losangeles-spot-2bfa348d.jpg",
      "alt": "할리우드",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Caleb George (https://unsplash.com/seemoris)",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Hollywood_sign_hill_view.jpg",
        "license": "CC0"
      }
    },
    "햄버거": {
      "src": "/images/spots/losangeles-food-13a98fce.jpg",
      "alt": "햄버거",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Luke",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Burger_King_double_cheeseburger.jpg",
        "license": "Public domain"
      }
    }
  },
  "macau": {
    "마카오 타워": {
      "src": "/images/spots/macau-spot-3.jpg",
      "alt": "마카오 타워",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "WiNG",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Macau_Tower_2009.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "성 바울 성당 유적": {
      "src": "/images/spots/macau-462a25fa-v3.jpg",
      "alt": "성 바울 성당 유적",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "shankar s. from Poona (pune), India, India",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Ruins_of_St_Paul%27s_(7822008302).jpg",
        "license": "CC BY 2.0"
      }
    },
    "세나도 광장": {
      "src": "/images/spots/macau-68a5d44a.jpg",
      "alt": "세나도 광장",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Андрей Суриков / Andrey Surikov. Original uploader was Су…",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Centre_of_Makau.jpg",
        "license": "CC BY 2.5"
      }
    },
    "아프리칸 치킨": {
      "src": "/images/spots/macau-b3f2c66e.jpg",
      "alt": "아프리칸 치킨",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Valeva1010",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:African_Piri_Piri_Chicken.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "에그타르트": {
      "src": "/images/spots/macau-food-1.jpg",
      "alt": "에그타르트",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Alpha",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Small_egg_tarts_at_Yum_Cha_Cafe,_2009.jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "주빠빠오": {
      "src": "/images/spots/macau-3da25ded.jpg",
      "alt": "주빠빠오",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "No machine-readable author provided. Chensiyuan assumed (…",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Porkchopbun.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "코타이 스트립": {
      "src": "/images/spots/macau-spot-4.jpg",
      "alt": "코타이 스트립",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "WiNG",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Cotai_Strip_Buildings_200907.jpg",
        "license": "CC BY-SA 3.0"
      }
    }
  },
  "madrid": {
    "그란 비아·마요르 광장": {
      "src": "/images/spots/madrid-68f71e39.jpg",
      "alt": "그란 비아·마요르 광장",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jorge Franganillo",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Madrid_Plaza_Mayor_(48733706273).jpg",
        "license": "CC BY 2.0"
      }
    },
    "레티로 공원": {
      "src": "/images/spots/madrid-spot-4.jpg",
      "alt": "레티로 공원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Carlos Delgado",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Monumento_a_Alfonso_XII_de_Espa%C3%B1a_en_los_Jardines_del_Retiro_-_04.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "마드리드 왕궁": {
      "src": "/images/spots/madrid-spot-2.jpg",
      "alt": "마드리드 왕궁",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Bernard Gagnon",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Royal_Palace_of_Madrid_02.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "오징어 튀김 샌드위치": {
      "src": "/images/spots/madrid-903b234f.jpg",
      "alt": "오징어 튀김 샌드위치",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Tamorlan",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Bocadillo_de_calamares-2009.jpg",
        "license": "CC BY 3.0"
      }
    },
    "추로스 콘 초콜라테": {
      "src": "/images/spots/madrid-53f3dae1.jpg",
      "alt": "추로스 콘 초콜라테",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Joy",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Chocolate_con_churros_(27343655726).jpg",
        "license": "CC BY 2.0"
      }
    },
    "코시도 마드릴레뇨": {
      "src": "/images/spots/madrid-71c2a462.jpg",
      "alt": "코시도 마드릴레뇨",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Smnt",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Cocido_madrile%C3%B1o.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "프라도 미술관": {
      "src": "/images/spots/madrid-spot-1.jpg",
      "alt": "프라도 미술관",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Emilio J. Rodríguez Posada",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Museo_del_Prado_2016_(25185969599).jpg",
        "license": "CC BY-SA 2.0"
      }
    }
  },
  "maldives": {
    "가루디야": {
      "src": "/images/spots/maldives-3408a685.jpg",
      "alt": "가루디야",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "LittleT889",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Garudiya.jpg",
        "license": "CC BY 4.0"
      }
    },
    "마스후니": {
      "src": "/images/spots/maldives-c458cbdb.jpg",
      "alt": "마스후니",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Xavier Romero-Frias",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Mas_huni-roshi087.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "말레 시내 산책": {
      "src": "/images/spots/maldives-536a27b6.jpg",
      "alt": "말레 시내 산책",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Shahee Ilyas",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Male-total.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "비스 키미야": {
      "src": "/images/spots/maldives-7248ae54.jpg",
      "alt": "비스 키미야",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "User: (WT-shared) Jpatokal at wts wikivoyage",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Masroshi_Maldives.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "수상 빌라 리조트": {
      "src": "/images/spots/maldives-63dd8bfe.jpg",
      "alt": "수상 빌라 리조트",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Martin Falbisoner",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Diamonds_Thudufushi_Beach_and_Water_Villas,_May_2017_-03.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "수상비행기 환초 비행": {
      "src": "/images/spots/maldives-06e1c663.jpg",
      "alt": "수상비행기 환초 비행",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Tetiana Stepanets",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Seaplane_on_turquoise_water,_Maldives_(DSC05484).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "하우스 리프 스노클링": {
      "src": "/images/spots/maldives-57e6fc06.jpg",
      "alt": "하우스 리프 스노클링",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Rudolph.A.furtado",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Snorkeling_in_the_Indian_Ocean_in_the_Maldives..JPG",
        "license": "CC0"
      }
    }
  },
  "marrakech": {
    "타진": {
      "src": "/images/spots/marrakech-29f54b07.jpg",
      "alt": "타진",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Yanygin Maxim",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Moroccan_tajine.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "쿠스쿠스": {
      "src": "/images/spots/marrakech-6fdb0d73.jpg",
      "alt": "쿠스쿠스",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Laurhim",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Couscous_(74111).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "민트티": {
      "src": "/images/spots/marrakech-35cd78d2.jpg",
      "alt": "민트티",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Munfarid1",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Moroccan_mint_tea_on_a_traditional_tray.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "제마 엘프나 광장": {
      "src": "/images/spots/marrakech-9caaca8a.jpg",
      "alt": "제마 엘프나 광장",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Herokk",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Jemaa_el-Fnaa_Marrakech_at_sunset.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "마조렐 정원": {
      "src": "/images/spots/marrakech-df081402.jpg",
      "alt": "마조렐 정원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Viault",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Le_jardin_des_majorelle_16.JPG",
        "license": "CC BY-SA 4.0"
      }
    },
    "바히아 궁전": {
      "src": "/images/spots/marrakech-e2b43e8f.jpg",
      "alt": "바히아 궁전",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Val Traveler",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Bahia_Palace_large_court.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "쿠투비아 모스크": {
      "src": "/images/spots/marrakech-8254afe5.jpg",
      "alt": "쿠투비아 모스크",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Baca12",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Mosqu%C3%A9e_de_la_Koutoubia_-_marakesh.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "matsuyama": {
    "감귤 주스": {
      "src": "/images/spots/matsuyama-e6588bde-v2.jpg",
      "alt": "감귤 주스",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Agency of the United States Department of Agriculture Edi…",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Orange_juice_1_edit1.jpg",
        "license": "Public domain"
      }
    },
    "다이메시": {
      "src": "/images/spots/matsuyama-58c3bd06.jpg",
      "alt": "다이메시",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Pcs34560 at Japanese Wikipedia This photo was taken with …",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:%E6%B0%97%E6%AF%94%E3%81%AE%E9%AF%9B%E3%82%81%E3%81%97_photo_by_Pcs34560_20160116_1300.jpg",
        "license": "Public domain"
      }
    },
    "도고온천 본관": {
      "src": "/images/spots/matsuyama-6f80c8d6.jpg",
      "alt": "도고온천 본관",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Japanexperterna.se",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Dogo_onsen_honkan_long_exposure.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "마쓰야마성": {
      "src": "/images/spots/matsuyama-6135211c.jpg",
      "alt": "마쓰야마성",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jyo81 (ja: User)",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Matsuyama_castle(Iyo)6.JPG",
        "license": "CC BY 3.0"
      }
    },
    "봇짱 당고": {
      "src": "/images/spots/matsuyama-8ab77610.jpg",
      "alt": "봇짱 당고",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jyo81 (ja:User)",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Botchan-Dango(a_Japanese_Cake_of_Matsuyama_City).JPG",
        "license": "CC BY 3.0"
      }
    },
    "봇짱 열차": {
      "src": "/images/spots/matsuyama-dd16a066.jpg",
      "alt": "봇짱 열차",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Daichan",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Botchan-ressha.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "오카이도 상점가": {
      "src": "/images/spots/matsuyama-e0fb4f65.jpg",
      "alt": "오카이도 상점가",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Asturio Cantabrio",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Matsuyama_Okaido_2021-08_ac_(3).jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "maui": {
    "포케": {
      "src": "/images/spots/maui-aa626537.jpg",
      "alt": "포케",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Mojmir Churavy",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Poke_Bowl_Losos_Zlaty_Klas_2025.jpg",
        "license": "CC0"
      }
    },
    "셰이브 아이스": {
      "src": "/images/spots/maui-85c71a9c.jpg",
      "alt": "셰이브 아이스",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "AlaskaDave",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Hilo_Ice_Shave.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "칼루아 피그": {
      "src": "/images/spots/maui-0b7d8404.jpg",
      "alt": "칼루아 피그",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Pacamah",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Homemade_Kalua_Pig.jpg",
        "license": "CC BY 4.0"
      }
    },
    "할레아칼라 국립공원": {
      "src": "/images/spots/maui-184eabdb.jpg",
      "alt": "할레아칼라 국립공원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "lamoix",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Haleakala_Crater_-_3527607478_(May_2009).jpg",
        "license": "CC BY 2.0"
      }
    },
    "하나 하이웨이": {
      "src": "/images/spots/maui-1b9c8e8b.jpg",
      "alt": "하나 하이웨이",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jonathanking",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Hana_Highway_Overlook.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "카아나팔리 해변": {
      "src": "/images/spots/maui-f5be3dfc.jpg",
      "alt": "카아나팔리 해변",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "dronepicr",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Kaanapali_Beach_Hawaii_(44826197345).jpg",
        "license": "CC BY 2.0"
      }
    },
    "몰로키니": {
      "src": "/images/spots/maui-30031a7d.jpg",
      "alt": "몰로키니",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Bossfrog",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Molokini-crater-maui.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "melbourne": {
    "그레이트 오션 로드": {
      "src": "/images/spots/melbourne-spot-3.jpg",
      "alt": "그레이트 오션 로드",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "User:Summi",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Great_ocean_road.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "미트파이": {
      "src": "/images/spots/melbourne-faff95cc.jpg",
      "alt": "미트파이",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Finbar.concaig",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Aussie_meat_pie_(cropped).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "스매시드 아보카도": {
      "src": "/images/spots/melbourne-3e8b66f5.jpg",
      "alt": "스매시드 아보카도",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Sarah Stierch",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Avocado_toast_at_the_girl_%26_the_fig_-_Sarah_Stierch.jpg",
        "license": "CC BY 4.0"
      }
    },
    "퀸 빅토리아 마켓": {
      "src": "/images/spots/melbourne-spot-4.jpg",
      "alt": "퀸 빅토리아 마켓",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Unknown",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:QueenVictoriaMarketBuildingFacade.jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "플랫화이트": {
      "src": "/images/spots/melbourne-7935c129.jpg",
      "alt": "플랫화이트",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "GeorgeMichaelFarewell",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Flat_white_coffee_with_pretty_feather_pattern.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "플린더스 스트리트역": {
      "src": "/images/spots/melbourne-f0951424-v3.jpg",
      "alt": "플린더스 스트리트역",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Dietmar Rabich",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Melbourne_(AU),_Flinders_Street_Railway_Station_--_2019_--_202623.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "호시어 레인": {
      "src": "/images/spots/melbourne-50350028.jpg",
      "alt": "호시어 레인",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "SuperJew",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Street_Art_in_Hosier_Lane_01.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "milan": {
    "리소토 알라 밀라네세": {
      "src": "/images/spots/milan-2fa8da88.jpg",
      "alt": "리소토 알라 밀라네세",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Number55",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Risotto_alla_Milanese.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "코톨레타 알라 밀라네세": {
      "src": "/images/spots/milan-9c5b6c61.jpg",
      "alt": "코톨레타 알라 밀라네세",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "mteson Marcelo Teson Los Angeles, CA, USA",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Milanesa.jpg",
        "license": "CC BY 2.0"
      }
    },
    "파네토네": {
      "src": "/images/spots/milan-d71fcdbc.jpg",
      "alt": "파네토네",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "N i c o l a from Fiumicino (Rome), Italy",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Panettone_-_Nicolettone_2017_-_IMG_7085_(31752542285).jpg",
        "license": "CC BY 2.0"
      }
    },
    "밀라노 대성당(두오모)": {
      "src": "/images/spots/milan-d9acce8c.jpg",
      "alt": "밀라노 대성당(두오모)",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jakub Hałun",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:20110724_Milan_Cathedral_5260.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "최후의 만찬": {
      "src": "/images/spots/milan-2224922d.jpg",
      "alt": "최후의 만찬",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Leonardo da Vinci",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Leonardo_da_Vinci_(1452-1519)_-_The_Last_Supper_(1495-1498).jpg",
        "license": "Public domain"
      }
    },
    "비토리오 에마누엘레 2세 갤러리아": {
      "src": "/images/spots/milan-0600dfc6.jpg",
      "alt": "비토리오 에마누엘레 2세 갤러리아",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "C messier",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Galleria_Vittorio_Emanuele_II_2382.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "스포르체스코 성": {
      "src": "/images/spots/milan-bb923b62.jpg",
      "alt": "스포르체스코 성",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Terragio67",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Castello_Sforzesco_(Milan)_-_The_main_entrance_heading_west.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "munich": {
    "바이스부어스트": {
      "src": "/images/spots/munich-c673f5ef.jpg",
      "alt": "바이스부어스트",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "No machine-readable author provided. Mattes assumed (base…",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Weisswurst.jpg",
        "license": "Public domain"
      }
    },
    "슈바인스학세": {
      "src": "/images/spots/munich-8c2bcb9a.jpg",
      "alt": "슈바인스학세",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Takeaway",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Schweinshaxe_Chiang_Mai.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "프레첼": {
      "src": "/images/spots/munich-d2ca05fa.jpg",
      "alt": "프레첼",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Fumikas Sagisavas",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Bavarian_pretzels%F0%9F%A5%A8.jpg",
        "license": "CC0"
      }
    },
    "마리엔 광장": {
      "src": "/images/spots/munich-22073806.jpg",
      "alt": "마리엔 광장",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Syced",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:November_2007,_Marienplatz_9.jpg",
        "license": "CC0"
      }
    },
    "레지덴츠": {
      "src": "/images/spots/munich-44caadfb.jpg",
      "alt": "레지덴츠",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Wilfredor",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Antiquarium,_M%C3%BCnchner_Residenz.jpg",
        "license": "CC0"
      }
    },
    "영국 정원": {
      "src": "/images/spots/munich-b450c3cd.jpg",
      "alt": "영국 정원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "High Contrast",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Monopteros_in_Englischer_Garten,_Munich.JPG",
        "license": "CC BY 3.0 de"
      }
    },
    "노이슈반슈타인 성": {
      "src": "/images/spots/munich-b22d1a31.jpg",
      "alt": "노이슈반슈타인 성",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Ximonic, Simo Räsänen (post-processing) &amp; Tauno Räsän…",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Neuschwanstein_Castle_from_Marienbr%C3%BCcke,_2011_May.jpg",
        "license": "CC BY-SA 3.0"
      }
    }
  },
  "nagasaki": {
    "나가사키 짬뽕": {
      "src": "/images/spots/nagasaki-806c851b.jpg",
      "alt": "나가사키 짬뽕",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "ノボホショコロトソ",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Champon_in_Nagasaki_01.jpg",
        "license": "CC BY 4.0"
      }
    },
    "사라우동": {
      "src": "/images/spots/nagasaki-9253d722.jpg",
      "alt": "사라우동",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Charles Haynes from Japanese restaurant Harima (播磨) in Ba…",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sara_udon_by_Charles_Haynes_in_Bangalore,_India.jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "카스텔라": {
      "src": "/images/spots/nagasaki-c7f590be.jpg",
      "alt": "카스텔라",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Ocdp",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Castella_001.jpg",
        "license": "CC0"
      }
    },
    "글로버 정원": {
      "src": "/images/spots/nagasaki-502d44ac.jpg",
      "alt": "글로버 정원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Fg2",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Nagasaki-Glover-Garden-5415.jpg",
        "license": "Public domain"
      }
    },
    "이나사야마": {
      "src": "/images/spots/nagasaki-71e6f44a.jpg",
      "alt": "이나사야마",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Tomio344456",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Nagasaki_City_View_from_Mount_Inasa,_Nagasaki_2014.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "나가사키 평화공원": {
      "src": "/images/spots/nagasaki-0fa9a810.jpg",
      "alt": "나가사키 평화공원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "RC-wiki-fr",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Nagasaki_peace_statue.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "군함도": {
      "src": "/images/spots/nagasaki-e6ce183e.jpg",
      "alt": "군함도",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jakub Hałun",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Hashima,_Nagasaki,_Japan,_20240814_1421_3380.jpg",
        "license": "CC BY 4.0"
      }
    }
  },
  "nagoya": {
    "나고야성": {
      "src": "/images/spots/nagoya-305133bb.jpg",
      "alt": "나고야성",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Base64",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Nagoya_Castle(Larger).jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "데바사키": {
      "src": "/images/spots/nagoya-food-3.jpg",
      "alt": "데바사키",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "kawanet",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Tebasaki_karaage_by_kawanet_in_Kanayama,_Nagoya.jpg",
        "license": "CC BY 2.0"
      }
    },
    "미소카츠": {
      "src": "/images/spots/nagoya-food-2.jpg",
      "alt": "미소카츠",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "No machine-readable author provided. 小太刀~commonswiki assu…",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:CodazziWarajiTonkatsu1.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "오스 상점가": {
      "src": "/images/spots/nagoya-bdb7f508.jpg",
      "alt": "오스 상점가",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "HQA02330",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Dospara-Osu-Nagoya-002.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "지브리 파크": {
      "src": "/images/spots/nagoya-24bd2aaa.jpg",
      "alt": "지브리 파크",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "lumoplank",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Ghibli_Park_-_GhibliPark285.jpg",
        "license": "CC0"
      }
    },
    "토요타 산업기술기념관": {
      "src": "/images/spots/nagoya-98e18508.jpg",
      "alt": "토요타 산업기술기념관",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Bariston",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Toyota_tecno_museum.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "히쓰마부시": {
      "src": "/images/spots/nagoya-food-1.jpg",
      "alt": "히쓰마부시",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Kanesue",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Hitsumabushi1.jpg",
        "license": "CC BY 2.0"
      }
    }
  },
  "newyork": {
    "뉴욕 피자": {
      "src": "/images/spots/newyork-00c0e1ac.jpg",
      "alt": "뉴욕 피자",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Hungrydudes",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:NYPizzaPie.jpg",
        "license": "CC BY 2.0"
      }
    },
    "메트로폴리탄 미술관": {
      "src": "/images/spots/newyork-f03e18f1.jpg",
      "alt": "메트로폴리탄 미술관",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Hugo Schneider",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Metropolitan_Museum_of_Art_(The_Met)_-_Central_Park,_NYC.jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "베이글": {
      "src": "/images/spots/newyork-food-2.jpg",
      "alt": "베이글",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Kristina D.C. Hoeppner",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Lox-and-bagel-02.jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "센트럴파크": {
      "src": "/images/spots/newyork-b737dc58.jpg",
      "alt": "센트럴파크",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jet Lowe",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Central_Park_New_York_City_New_York_23_cropped.jpg",
        "license": "Public domain"
      }
    },
    "스테이크": {
      "src": "/images/spots/newyork-b75fc718.jpg",
      "alt": "스테이크",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "NV89119",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Steak_dinner_-_Indianapolis_-_2006.jpg",
        "license": "CC BY 2.0"
      }
    },
    "자유의 여신상": {
      "src": "/images/spots/newyork-spot-4.jpg",
      "alt": "자유의 여신상",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "User:Mcj1800",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Lady_Liberty_under_a_blue_sky_(cropped).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "타임스스퀘어": {
      "src": "/images/spots/newyork-spot-1.jpg",
      "alt": "타임스스퀘어",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Terabass",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:New_york_times_square-terabass.jpg",
        "license": "CC BY-SA 3.0"
      }
    }
  },
  "nhatrang": {
    "나트랑 해변": {
      "src": "/images/spots/nhatrang-d0d88658.jpg",
      "alt": "나트랑 해변",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Kaz Ish",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Nha_Trang_,_Vietnam_-_panoramio_(35).jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "넴느엉": {
      "src": "/images/spots/nhatrang-9d2b5340.jpg",
      "alt": "넴느엉",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Letruongan1122",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:M%E1%BA%B9t_nem_n%C6%B0%E1%BB%9Bng_Nha_Trang.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "분까": {
      "src": "/images/spots/nhatrang-1c1d5e5b.jpg",
      "alt": "분까",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Nguyen Thi Quynh Tram",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Bun_cha_ca_nha_trang.jpg",
        "license": "CC BY 3.0"
      }
    },
    "빈원더스": {
      "src": "/images/spots/nhatrang-3cbb9358.jpg",
      "alt": "빈원더스",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "James Nguyễn",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Vinpearl_Hotel_-_Nha_Trang.jpg",
        "license": "CC BY 2.0"
      }
    },
    "뽀나가르 참탑": {
      "src": "/images/spots/nhatrang-f27f33e1.jpg",
      "alt": "뽀나가르 참탑",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Makarenko Sasha",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Th%C3%A1p_B%C3%A0_PONAGAR_-_panoramio.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "섬 호핑 투어": {
      "src": "/images/spots/nhatrang-7ee9bb01.jpg",
      "alt": "섬 호핑 투어",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Baoothersks",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Island_in_Nha_Trang_Bay.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "해산물": {
      "src": "/images/spots/nhatrang-b0ea34bb-v2.jpg",
      "alt": "해산물",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Thang Nguyen from Nottingham, United Kingdom",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:B%C3%A1nh_t%C3%B4m.jpg",
        "license": "CC BY-SA 2.0"
      }
    }
  },
  "nice": {
    "니스식 샐러드(살라드 니수아즈)": {
      "src": "/images/spots/nice-3c716ade.jpg",
      "alt": "니스식 샐러드(살라드 니수아즈)",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "cyclonebill from Copenhagen, Denmark",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Salade_ni%C3%A7oise_(7545098258).jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "소카": {
      "src": "/images/spots/nice-7831278a.jpg",
      "alt": "소카",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Paul Downey from Berkhamsted, UK",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Socca_in_Nice.jpg",
        "license": "CC BY 2.0"
      }
    },
    "라타투이": {
      "src": "/images/spots/nice-8c9ec4b0.jpg",
      "alt": "라타투이",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Arnaud 25",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Ratatouille_001.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "프롬나드 데 장글레": {
      "src": "/images/spots/nice-190570e2.jpg",
      "alt": "프롬나드 데 장글레",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Alexander Migl",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Promenade_des_Anglais_Nice_IMG_1255.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "니스 구시가지": {
      "src": "/images/spots/nice-ce0f5652.jpg",
      "alt": "니스 구시가지",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Baptiste Rossi",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Vue_du_Vieux-Nice.jpg",
        "license": "Public domain"
      }
    },
    "성 언덕(콜린 뒤 샤토)": {
      "src": "/images/spots/nice-cc80f004.jpg",
      "alt": "성 언덕(콜린 뒤 샤토)",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Unknown",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Dscn0062-nice-port-castle-hill_crop_1200x600.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "모나코": {
      "src": "/images/spots/nice-09ee011a.jpg",
      "alt": "모나코",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Uhooep",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Port_Hercules,_Monaco.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "okinawa": {
    "고야 참푸루": {
      "src": "/images/spots/okinawa-8d856e34.jpg",
      "alt": "고야 참푸루",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jpatokal",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Goya_Champuru_at_Yumenoya.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "국제거리": {
      "src": "/images/spots/okinawa-72b11bfc.jpg",
      "alt": "국제거리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "TurnOnTheNight",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Night_at_Kokusai-dori_20250503182742.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "오키나와 소바": {
      "src": "/images/spots/okinawa-food-1.jpg",
      "alt": "오키나와 소바",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "くろふね",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:%E3%82%BD%E3%83%BC%E3%82%AD%E3%81%9D%E3%81%B0%EF%BC%88%E6%B2%96%E7%B8%84%E3%81%9D%E3%81%B0%E5%B0%82%E9%96%80%E3%82%84%E3%82%93%E3%81%B0%E3%82%8B%E3%83%BB%E6%9C%89%E6%A5%BD%E7%94%BA%E4%BA%A4%E9%80%9A%E4%BC%9A%E9%A4%A8%EF%BC%8920240608-P1043176.jpg",
        "license": "CC BY 4.0"
      }
    },
    "츄라우미 수족관": {
      "src": "/images/spots/okinawa-0905304d.jpg",
      "alt": "츄라우미 수족관",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Bernie Ongewe",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Okinawa_Churaumi_Aquarium_2.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "케라마 제도": {
      "src": "/images/spots/okinawa-36c5138c.jpg",
      "alt": "케라마 제도",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Hashi photo",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Furuzamami_beach_Okinawa_Zamami.jpg",
        "license": "CC BY 3.0"
      }
    },
    "타코라이스": {
      "src": "/images/spots/okinawa-3c4f5966.jpg",
      "alt": "타코라이스",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Nelo Hotsuma",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Taco_Rice_(cropped).jpg",
        "license": "CC BY 2.0"
      }
    },
    "해안 드라이브": {
      "src": "/images/spots/okinawa-1242b5cf.jpg",
      "alt": "해안 드라이브",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "CEphoto, Uwe Aranas",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Nago_Okinawa_Kouri-Bridge-01.jpg",
        "license": "CC BY-SA 3.0"
      }
    }
  },
  "osaka": {
    "교토·나라 당일치기": {
      "src": "/images/spots/osaka-7f439b05.jpg",
      "alt": "교토·나라 당일치기",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Immanuel Giel",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Deer_at_Todaiji_(8).jpg",
        "license": "CC0"
      }
    },
    "도톤보리": {
      "src": "/images/spots/osaka-spot-1.jpg",
      "alt": "도톤보리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Tokumeigakarinoaoshima",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Dotombori_neon_signs.JPG",
        "license": "CC0"
      }
    },
    "오사카성": {
      "src": "/images/spots/osaka-05356c64.jpg",
      "alt": "오사카성",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "663highland",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Osaka_Castle_03bs3200.jpg",
        "license": "CC BY 2.5"
      }
    },
    "오코노미야키": {
      "src": "/images/spots/osaka-food-2.jpg",
      "alt": "오코노미야키",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "ume-y",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Okonomiyaki_001.jpg",
        "license": "CC BY 2.0"
      }
    },
    "유니버설 스튜디오 재팬": {
      "src": "/images/spots/osaka-727eb234.jpg",
      "alt": "유니버설 스튜디오 재팬",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Csiiiyu",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Universal_Studios_Japan_entrance.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "쿠시카츠": {
      "src": "/images/spots/osaka-food-3.jpg",
      "alt": "쿠시카츠",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "OiMax",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Miso_katsu_by_OiMax.jpg",
        "license": "CC BY 2.0"
      }
    },
    "타코야키": {
      "src": "/images/spots/osaka-food-1.jpg",
      "alt": "타코야키",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "heiwa4126",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Takoyaki_by_yomi955.jpg",
        "license": "CC BY 2.0"
      }
    }
  },
  "paris": {
    "루브르 박물관": {
      "src": "/images/spots/paris-spot-d03ff85c.jpg",
      "alt": "루브르 박물관",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Benh LIEU SONG",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Cour_Napol%C3%A9on_at_night_-_Louvre.jpg",
        "license": "CC BY 2.5"
      }
    },
    "마카롱": {
      "src": "/images/spots/paris-9343d0c9.jpg",
      "alt": "마카롱",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Michelle Naherny",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:VanillaMacaron.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "몽마르트르": {
      "src": "/images/spots/paris-spot-3.jpg",
      "alt": "몽마르트르",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Christophe Meneboeuf",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Montmarte_2_(pixinn.net).jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "베르사유 궁전": {
      "src": "/images/spots/paris-ae3fb7f1.jpg",
      "alt": "베르사유 궁전",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Julian Lupyan",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Main_Fa%C3%A7ade,_Palace_of_Versailles,_Cour_Royale.jpg",
        "license": "Public domain"
      }
    },
    "스테이크 프리트": {
      "src": "/images/spots/paris-5ba8581b.jpg",
      "alt": "스테이크 프리트",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Missvain",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Reel_and_Brand_-_September_2021_-_Sarah_Stierch_05.jpg",
        "license": "CC BY 4.0"
      }
    },
    "에펠탑": {
      "src": "/images/spots/paris-b73593c9.jpg",
      "alt": "에펠탑",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Benh LIEU SONG",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Tour_Eiffel_Wikimedia_Commons_(cropped).jpg",
        "license": "Public domain"
      }
    },
    "크루아상·바게트": {
      "src": "/images/spots/paris-c4a879f2.jpg",
      "alt": "크루아상·바게트",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Petr Kratochvil",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Croissant-Petr_Kratochvil.jpg",
        "license": "CC0"
      }
    }
  },
  "pattaya": {
    "쏨땀": {
      "src": "/images/spots/pattaya-19a33f4d.jpg",
      "alt": "쏨땀",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "ssour",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Khmer-style_green_papaya_salad.jpg",
        "license": "CC BY 2.0"
      }
    },
    "똠얌꿍": {
      "src": "/images/spots/pattaya-a4be382c.jpg",
      "alt": "똠얌꿍",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Andy Li",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Tom_Yum_Goong_Noodle_Soup_-_Nok_Nok_Kitchen_at_The_Cow_2024-03-28.jpg",
        "license": "CC0"
      }
    },
    "진리의 성전": {
      "src": "/images/spots/pattaya-e9987224.jpg",
      "alt": "진리의 성전",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Rolf Heinrich, Köln",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sanctuary_of_Truth_2016-02-19-02.jpg",
        "license": "CC BY 3.0"
      }
    },
    "농눗 빌리지": {
      "src": "/images/spots/pattaya-b6400dd4.jpg",
      "alt": "농눗 빌리지",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Brenden Brain",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Nong_Nooch_Tropical_Botanical_Garden.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "워킹 스트리트": {
      "src": "/images/spots/pattaya-7db861c1.jpg",
      "alt": "워킹 스트리트",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "nakhon100",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Walking_Street,_Pattaya_(3662096253).jpg",
        "license": "CC BY 2.0"
      }
    },
    "뿌팟퐁커리": {
      "src": "/images/spots/pattaya-ac71125c.jpg",
      "alt": "뿌팟퐁커리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "User:Takoradee",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Pu_Phat_Phong_Kari.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "산호섬(꼬란)": {
      "src": "/images/spots/pattaya-99f921d9.jpg",
      "alt": "산호섬(꼬란)",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Ambralina",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Koh_larn_2022.jpg",
        "license": "CC0"
      }
    }
  },
  "penang": {
    "차퀘티아우": {
      "src": "/images/spots/penang-cd88a694.jpg",
      "alt": "차퀘티아우",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Wiki Farazi",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Char_kway_teow_(kuetiau_goreng)_of_Dann_Char_Kuey_Teow_at_Permatang_Tok_Jaya,_SPU_20240915_183329.jpg",
        "license": "CC0"
      }
    },
    "아삼 락사": {
      "src": "/images/spots/penang-b2c1756f.jpg",
      "alt": "아삼 락사",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Ardzun",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Asam_Laksa_at_KLCC_(1).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "첸돌": {
      "src": "/images/spots/penang-230fea11.jpg",
      "alt": "첸돌",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Xlr8ion",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Cendol_in_Penang.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "조지타운": {
      "src": "/images/spots/penang-c5179005.jpg",
      "alt": "조지타운",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "CEphoto, Uwe Aranas",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Penang_Malaysia_The-George-Town-Dispensary-01.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "페낭 힐": {
      "src": "/images/spots/penang-7e5034ef.jpg",
      "alt": "페낭 힐",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "HundenvonPenang",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Penang_Hill_funicular_railway.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "극락사": {
      "src": "/images/spots/penang-927b9c6c.jpg",
      "alt": "극락사",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "CEphoto, Uwe Aranas",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Penang_Malaysia_Kek-Lok-Si-Temple-03.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "바투 페링기": {
      "src": "/images/spots/penang-0dbca8d5.jpg",
      "alt": "바투 페링기",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "*angys*",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Batu_Ferringhi_beach_(221002)_04.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "phuket": {
    "똠얌꿍": {
      "src": "/images/spots/phuket-food-1.jpg",
      "alt": "똠얌꿍",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Vee Satayamas",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Tom_yam_kung_1.jpg",
        "license": "CC BY 2.0"
      }
    },
    "미 홋끼엔": {
      "src": "/images/spots/phuket-4721d2ef.jpg",
      "alt": "미 홋끼엔",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "brown_colour",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:KL_hokkien_mee.jpg",
        "license": "CC BY 2.0"
      }
    },
    "빅 부다": {
      "src": "/images/spots/phuket-e378b7db.jpg",
      "alt": "빅 부다",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Subhrajyoti07",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:The_Big_Buddha,_Phuket.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "빠통 비치": {
      "src": "/images/spots/phuket-40f44168.jpg",
      "alt": "빠통 비치",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Arnaud-Victor Monteux",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Long-Tail_Boats_on_Patong_Beach_Pukhet.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "푸껫 올드타운": {
      "src": "/images/spots/phuket-1242e586.jpg",
      "alt": "푸껫 올드타운",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Christophe95",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Thalang_Road,_Old_Phuket_Town.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "피피섬": {
      "src": "/images/spots/phuket-2a346631.jpg",
      "alt": "피피섬",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Diego Delso",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Isla_Phi_Phi_Lay,_Tailandia,_2013-08-19,_DD_04.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "해산물 바비큐": {
      "src": "/images/spots/phuket-5f6d1812.jpg",
      "alt": "해산물 바비큐",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "PattayaPatrol",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:DFC_5516_Freshly_grilled_prawns_lined_up_for_sale_at_a_local_market_in_Sattahip_Thailand.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "phuquoc": {
    "고이까 찌": {
      "src": "/images/spots/phuquoc-3f18bea4.jpg",
      "alt": "고이까 찌",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "OlBoes",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:G%E1%BB%8Fi_C%C3%A1_Tr%C3%ADch.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "분꾸어이": {
      "src": "/images/spots/phuquoc-f3b47fe0.jpg",
      "alt": "분꾸어이",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Phương Huy",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:B%C3%A1nh_canh_c%C3%A1_l%C3%B3c_(b%C3%A1nh_canh_b%E1%BB%99t_m%C3%AC)_%E1%BB%9F_P1_%C4%90%C3%B4ng_H%C3%A0,_T%E1%BA%BFt_n%C4%83m_2019_(2).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "사오 비치": {
      "src": "/images/spots/phuquoc-916b3881.jpg",
      "alt": "사오 비치",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "[//commons.wikimedia.org/wiki/User:Trantuonglam Trantuong…",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Bai-sao-phu-quoc-tuonglamphotos.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "선셋 타운": {
      "src": "/images/spots/phuquoc-f8605edd.jpg",
      "alt": "선셋 타운",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Vivu Vietnam",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sunset_Town_Phu_Quoc_at_night.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "즈엉동 야시장": {
      "src": "/images/spots/phuquoc-3189c4ca.jpg",
      "alt": "즈엉동 야시장",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Fox Travels",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Dinh_Cau_Night_Market_-_panoramio.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "해산물 바비큐": {
      "src": "/images/spots/phuquoc-5f6d1812-v2.jpg",
      "alt": "해산물 바비큐",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "John Thompson from Iqaluit",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Ju_Xiang_Yuan_Restaurant,_Ottawa_-_Grilled_Squid_(6453787439).jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "혼텀 케이블카": {
      "src": "/images/spots/phuquoc-803503c2.jpg",
      "alt": "혼텀 케이블카",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Klientos",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:H%C3%B2n_Th%C6%A1m_cable_car_above_the_An_Th%E1%BB%9Bi_township.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "prague": {
    "구시가지 광장": {
      "src": "/images/spots/prague-22d39714.jpg",
      "alt": "구시가지 광장",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Tadeáš Gregor",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Jan_Hus_Statue,_Old_Town_Square.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "꼴레뇨": {
      "src": "/images/spots/prague-080473cf.jpg",
      "alt": "꼴레뇨",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "N509FZ",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Schweinshaxe_at_Der_Landgraf,_Fangzhuang_(20211001174341).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "스비치코바": {
      "src": "/images/spots/prague-food-2.jpg",
      "alt": "스비치코바",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Matyáš Havel",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sv%C3%AD%C4%8Dkov%C3%A1_na_smetan%C4%9B.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "체스키크룸로프": {
      "src": "/images/spots/prague-spot-4.jpg",
      "alt": "체스키크룸로프",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Ondřej Koníček",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Ceskykrumlov.JPG",
        "license": "CC BY 3.0"
      }
    },
    "체코 맥주": {
      "src": "/images/spots/prague-d1302a9e.jpg",
      "alt": "체코 맥주",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Steven Walling",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Pilsner_urquell_mug.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "카를교": {
      "src": "/images/spots/prague-907051cf.jpg",
      "alt": "카를교",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Tadeáš Gregor",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Charles_Bridge_Covid.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "프라하성": {
      "src": "/images/spots/prague-c6a1833d.jpg",
      "alt": "프라하성",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Tilman2007",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Karl%C5%AFv_most_Praha,_Star%C3%A9_M%C4%9Bsto_20170810_007.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "qingdao": {
    "라오산": {
      "src": "/images/spots/qingdao-a032fc41.jpg",
      "alt": "라오산",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Pratyeka",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Laoshan-mountain-with-rocks.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "양꼬치": {
      "src": "/images/spots/qingdao-82a0986d.jpg",
      "alt": "양꼬치",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "SoHome Jacaranda Lilau",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Barbecued_lamb_sticks.jpg",
        "license": "Public domain"
      }
    },
    "잔교": {
      "src": "/images/spots/qingdao-ba9e2aa9.jpg",
      "alt": "잔교",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Windmemories",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:20240729_Zhanqiao_02.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "칭다오 맥주": {
      "src": "/images/spots/qingdao-5305607b-v2.jpg",
      "alt": "칭다오 맥주",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Erik Cleves Kristensen",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Tsingtao_(28439950155).jpg",
        "license": "CC BY 2.0"
      }
    },
    "칭다오 맥주 박물관": {
      "src": "/images/spots/qingdao-4fe58959.jpg",
      "alt": "칭다오 맥주 박물관",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Pauloleong2002",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Steam_came_out_from_beer_factory.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "팔대관": {
      "src": "/images/spots/qingdao-e5b73986.jpg",
      "alt": "팔대관",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Windmemories",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:20151212_Badaguan_03.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "해산물 요리": {
      "src": "/images/spots/qingdao-8c16aaf1.jpg",
      "alt": "해산물 요리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "N509FZ",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Grilled_seafood_platter_at_Saizeriya_Tongzhou_Beiyuan_(20210222183156).jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "queenstown": {
    "양갈비": {
      "src": "/images/spots/queenstown-adfb9740.jpg",
      "alt": "양갈비",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Acabashi",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Rack_of_lamb_cutlets_dinner_at_Black_Horse_Inn,_West_Sussex,_England.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "파블로바": {
      "src": "/images/spots/queenstown-fef44b9b.jpg",
      "alt": "파블로바",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Hazel Fowler",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Pavlova_dessert.JPG",
        "license": "Public domain"
      }
    },
    "스카이라인 곤돌라": {
      "src": "/images/spots/queenstown-eadfa8c4.jpg",
      "alt": "스카이라인 곤돌라",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Skyline Enterprises NZ",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Skyline_Queenstown_Gondola.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "밀퍼드 사운드": {
      "src": "/images/spots/queenstown-1d273204.jpg",
      "alt": "밀퍼드 사운드",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Krzysztof Golik",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Milford_Sound_in_Fiordland_National_Park_01.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "카와라우 다리 번지점프": {
      "src": "/images/spots/queenstown-e09cd7c0.jpg",
      "alt": "카와라우 다리 번지점프",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "sussexbirder",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Kawarau_Bridge_43m_Bungy_Jumping.jpg",
        "license": "CC BY 2.0"
      }
    },
    "애로타운": {
      "src": "/images/spots/queenstown-eb210494.jpg",
      "alt": "애로타운",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "edwin.11",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Arrowtown_(4678481119).jpg",
        "license": "CC BY 2.0"
      }
    },
    "퍼그버거": {
      "src": "/images/spots/queenstown-f48e66c4.jpg",
      "alt": "뉴질랜드식 버거와 감자튀김 (퍼그버거 매장 사진 아님)",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Carlos Pacheco from Toronto, Canada",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Hamburger_and_chips_at_Rotorua,_NZ_(52375987637).jpg",
        "license": "CC BY 2.0"
      }
    }
  },
  "rome": {
    "바티칸 박물관": {
      "src": "/images/spots/rome-spot-2.jpg",
      "alt": "바티칸 박물관",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "No machine-readable author provided. Fb78 assumed (based …",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Rome_Vatican_Museums.jpg",
        "license": "CC BY 2.5"
      }
    },
    "젤라토": {
      "src": "/images/spots/rome-food-3.jpg",
      "alt": "젤라토",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Cafemia",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:CafeMia.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "카르보나라": {
      "src": "/images/spots/rome-cdb8624b.jpg",
      "alt": "카르보나라",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Javier Somoza",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Espaguetis_carbonara.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "카초 에 페페": {
      "src": "/images/spots/rome-food-2.jpg",
      "alt": "카초 에 페페",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Der Zahir",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Spaghetti_cacio_e_pepe_(creamy_as_it_should_be).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "콜로세움": {
      "src": "/images/spots/rome-spot-1.jpg",
      "alt": "콜로세움",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "FeaturedPics",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Colosseo_2020.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "트레비 분수": {
      "src": "/images/spots/rome-spot-141ca96e.jpg",
      "alt": "트레비 분수",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "NikonZ7II",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Trevi_Fountain_-_Roma.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "판테온": {
      "src": "/images/spots/rome-spot-f7cd645c.jpg",
      "alt": "판테온",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "NikonZ7II",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Pantheon_(Rome)_-_Right_side_and_front.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "saipan": {
    "그로토": {
      "src": "/images/spots/saipan-771b30f7.jpg",
      "alt": "그로토",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Abasaa",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Grotto_in_Saipan_4.JPG",
        "license": "Public domain"
      }
    },
    "레드라이스": {
      "src": "/images/spots/saipan-e5e08618.jpg",
      "alt": "레드라이스",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Maryam S.",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Mexican_rice_and_beans.jpg",
        "license": "CC BY 2.0"
      }
    },
    "마나가하섬": {
      "src": "/images/spots/saipan-spot-1.jpg",
      "alt": "마나가하섬",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "User:Takoradee",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Managaha_overview.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "마이크로 비치": {
      "src": "/images/spots/saipan-caf64e4b.jpg",
      "alt": "마이크로 비치",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "skyseeker from Yokohama, Japan",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Micro_Beach._(3609732).jpg",
        "license": "CC BY 2.0"
      }
    },
    "버드 아일랜드": {
      "src": "/images/spots/saipan-156a6f97.jpg",
      "alt": "버드 아일랜드",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "David Burdick",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Northern_Mariana_Islands_banner_Bird_Island_at_Saipan.jpg",
        "license": "Public domain"
      }
    },
    "차모로 바비큐": {
      "src": "/images/spots/saipan-9a3c3b8b.jpg",
      "alt": "차모로 바비큐",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Benoît Prieur",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Brochettes_de_poulet_marin%C3%A9_en_fin_de_cuisson_au_barbecue_(avril_2020).jpg",
        "license": "CC0"
      }
    },
    "해산물": {
      "src": "/images/spots/saipan-b0ea34bb-v2.jpg",
      "alt": "해산물",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Marek Ślusarczyk (Tupungato) Photo portfolio",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Seafood_in_Spain_-_Gran_Canaria_grilled_fish_and_seafood_plate.jpg",
        "license": "CC BY 3.0"
      }
    }
  },
  "sanfrancisco": {
    "금문교": {
      "src": "/images/spots/sanfrancisco-f78f9c83.jpg",
      "alt": "금문교",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Frank Schulenburg",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Golden_Gate_Bridge_as_seen_from_Battery_East.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "던저니스 크랩": {
      "src": "/images/spots/sanfrancisco-dcb7d516-v2.jpg",
      "alt": "던저니스 크랩",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jim G from Silicon Valley, CA, USA",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Crab_and_Chardonnay_Dinner,_Signorello_Estate_Winery,_Napa,_CA_(8419095302).jpg",
        "license": "CC BY 2.0"
      }
    },
    "미션 부리토": {
      "src": "/images/spots/sanfrancisco-4ea305cc.jpg",
      "alt": "미션 부리토",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Swift Benjamin from Campbell, ca, United States",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Shredded_pork_burrito.jpg",
        "license": "CC BY 2.0"
      }
    },
    "알카트라즈섬": {
      "src": "/images/spots/sanfrancisco-spot-3.jpg",
      "alt": "알카트라즈섬",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Frank Schulenburg",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Alcatraz_Island_as_seen_from_the_East.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "케이블카": {
      "src": "/images/spots/sanfrancisco-dc4b21f9-v3.jpg",
      "alt": "케이블카",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Dietmar Rabich",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:San_Francisco_(California,_USA),_Cable_Car_--_2012_--_4180.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "클램 차우더": {
      "src": "/images/spots/sanfrancisco-7e96940e.jpg",
      "alt": "클램 차우더",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jon SullivanThe original uploader was Y6y6y6 at English W…",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Quail_07_bg_041506.jpg",
        "license": "Public domain"
      }
    },
    "피셔맨스 워프·피어 39": {
      "src": "/images/spots/sanfrancisco-33e00c81.jpg",
      "alt": "피셔맨스 워프·피어 39",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Chris6d",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Pier_39_in_2021.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "sanya": {
    "난산 문화관광구": {
      "src": "/images/spots/sanya-5fd771f5.jpg",
      "alt": "난산 문화관광구",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Gary Todd from Xinzheng, China",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Bodhisattva_Guanyin_Statue,_Nanshan_Guanyin_Park_(10098564166).jpg",
        "license": "CC0"
      }
    },
    "야룽베이": {
      "src": "/images/spots/sanya-ee9db3c4-v3.jpg",
      "alt": "야룽베이",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Shizhao",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Yalong_Bay_2007.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "원창계": {
      "src": "/images/spots/sanya-023c2779.jpg",
      "alt": "원창계",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "EVOW Sahgyune Paiem KAASEI 02238",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:HK_SYP_%E8%A5%BF%E7%92%B0_Sai_Ying_Pun_%E5%BE%B7%E8%BC%94%E9%81%93%E8%A5%BF_308_Des_Voeux_Road_West_%E9%A3%9F%E7%A5%9E%E9%BA%97%E5%AE%AE%E9%85%92%E5%AE%B6_Chinese_Banquet_Seafood_Restaurant_food_%E6%B5%B7%E5%8D%97_%E6%96%87%E6%98%8C_%E7%99%BD%E5%88%87%E9%9B%9E_Hainan_Wenchang_White_Cut_Chicken_January_2026_N13P_02.jpg",
        "license": "CC0"
      }
    },
    "칭부량": {
      "src": "/images/spots/sanya-058454ad.jpg",
      "alt": "칭부량",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "N509FZ",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Coconut_milk_Ching_Bo_Leung_(20220421141453).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "톈야하이자오": {
      "src": "/images/spots/sanya-be67f1c8.jpg",
      "alt": "톈야하이자오",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "N509FZ",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Beach_of_Tianya-Haijiao_near_Tianya_Rock_(20230325134441).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "하이난 해산물": {
      "src": "/images/spots/sanya-7d03f201.jpg",
      "alt": "하이난 해산물",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "N509FZ",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Zaopocu_seafood_rice_noodle_soup_at_Qiansheng_Hainanfen,_Sanya_(20230326124453).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "하이탕베이 면세점": {
      "src": "/images/spots/sanya-9c9b0e35.jpg",
      "alt": "하이탕베이 면세점",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Charlie fong",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Haitang_Bay_in_Sanya.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "sapporo": {
    "미소 라멘": {
      "src": "/images/spots/sapporo-5a90087d.jpg",
      "alt": "미소 라멘",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "ノボホショコロトソ",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Miso_ramen_of_Sapporo_01.jpg",
        "license": "CC BY 4.0"
      }
    },
    "비에이·후라노": {
      "src": "/images/spots/sapporo-7b4cf459.jpg",
      "alt": "비에이·후라노",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jialiang Gao www.peace-on-earth.org",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Biei_Hokkaido.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "수프카레": {
      "src": "/images/spots/sapporo-002ba2fb.jpg",
      "alt": "수프카레",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Benford Choi",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Soup-Curry_%EF%BC%9A_PICANTE,_Sapporo,_Japan_-_panoramio.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "스스키노": {
      "src": "/images/spots/sapporo-44eeaa2a.jpg",
      "alt": "스스키노",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Chuoterminal 02 from jawp This photo was taken with Canon…",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sapporo_tram_Susukino_station_platform_20160207_205636.jpg",
        "license": "CC BY 3.0"
      }
    },
    "오도리 공원": {
      "src": "/images/spots/sapporo-6501e227.jpg",
      "alt": "오도리 공원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "LR0725",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Odori_park_at_Sapporo_TV_tower.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "오타루 운하": {
      "src": "/images/spots/sapporo-7c018f1b.jpg",
      "alt": "오타루 운하",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Tan Wei Liang Byorn",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Otaru_Canal_HDR1.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "징기스칸": {
      "src": "/images/spots/sapporo-85f04ca8.jpg",
      "alt": "징기스칸",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jesper Rautell Balle",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Jingisukan_japanese_mutton_barbecue.jpg",
        "license": "CC BY 3.0"
      }
    }
  },
  "seattle": {
    "던저니스 크랩·굴": {
      "src": "/images/spots/seattle-18374f2d-v2.jpg",
      "alt": "던저니스 크랩·굴",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jud McCranie",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Six_steamed_oysters_on_the_half_shell.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "레이니어산 국립공원": {
      "src": "/images/spots/seattle-spot-4.jpg",
      "alt": "레이니어산 국립공원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Samuel Kerr",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Mount_Rainier_from_above_Myrtle_Falls_in_August.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "스페이스 니들": {
      "src": "/images/spots/seattle-spot-6afaea77.jpg",
      "alt": "스페이스 니들",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Another Believer",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Seattle,_October_6,_2023_-_60.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "시애틀 커피": {
      "src": "/images/spots/seattle-04564e76.jpg",
      "alt": "시애틀 커피",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "John Anderson",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Starbucks_street_musician.jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "치훌리 가든 앤 글래스": {
      "src": "/images/spots/seattle-7414bc83.jpg",
      "alt": "치훌리 가든 앤 글래스",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "BrandieBreezy",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Chihuly_Entrance.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "클램 차우더": {
      "src": "/images/spots/seattle-food-1.jpg",
      "alt": "클램 차우더",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jon SullivanThe original uploader was Y6y6y6 at English W…",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Quail_07_bg_041506.jpg",
        "license": "Public domain"
      }
    },
    "파이크 플레이스 마켓": {
      "src": "/images/spots/seattle-spot-2.jpg",
      "alt": "파이크 플레이스 마켓",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Rickvaughn",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Pike_Place_Market_Center_Sign.jpg",
        "license": "CC BY 3.0"
      }
    }
  },
  "shanghai": {
    "동방명주": {
      "src": "/images/spots/shanghai-e1d22a3f.jpg",
      "alt": "동방명주",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "This Photo was taken by Supanut Arunoprayote. Feel free t…",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Oriental_Pearl_Tower_20251126.jpg",
        "license": "CC BY 4.0"
      }
    },
    "상하이 디즈니랜드": {
      "src": "/images/spots/shanghai-spot-4.jpg",
      "alt": "상하이 디즈니랜드",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jeremy Thompson",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Enchanted_Storybook_Castle.jpg",
        "license": "CC BY 2.0"
      }
    },
    "샤오롱바오": {
      "src": "/images/spots/shanghai-cce97229.jpg",
      "alt": "샤오롱바오",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Peachyeung316",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:A_Xiaolongbao_from_The_Modern_Shanghai.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "성젠바오": {
      "src": "/images/spots/shanghai-0ab8138a.jpg",
      "alt": "성젠바오",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Brian Harrington Spier",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sheng_Jian_Bao_on_a_pan.jpg",
        "license": "CC BY-SA 2.0"
      }
    },
    "예원": {
      "src": "/images/spots/shanghai-spot-3.jpg",
      "alt": "예원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Unknown",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Shanghai_yuyuan_gardensJPG.jpg",
        "license": "Public domain"
      }
    },
    "와이탄": {
      "src": "/images/spots/shanghai-spot-1.jpg",
      "alt": "와이탄",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Georgio",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Promenade_du_Bund.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "홍샤오러우": {
      "src": "/images/spots/shanghai-a0ba18a7.jpg",
      "alt": "홍샤오러우",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "FotoosVanRobin Photostream",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:%E7%B4%85%E7%87%92%E8%82%89_Braised_pork_in_brown_sauce.jpg",
        "license": "CC BY 2.0"
      }
    }
  },
  "siemreap": {
    "아목": {
      "src": "/images/spots/siemreap-cd28a288.jpg",
      "alt": "아목",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Marcin Konsek",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:2016_Phnom_Penh,_Amok_trey_(02).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "록락": {
      "src": "/images/spots/siemreap-a7d7da26.jpg",
      "alt": "록락",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Satdeep Gill",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Beef_Lok_Lak_at_Krong_Kracheh.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "꾸이띠우": {
      "src": "/images/spots/siemreap-ae300795.jpg",
      "alt": "꾸이띠우",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Pwordissony",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Katieu.jpg",
        "license": "Public domain"
      }
    },
    "앙코르와트": {
      "src": "/images/spots/siemreap-33ed4834.jpg",
      "alt": "앙코르와트",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jakub Hałun",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:20171126_Angkor_Wat_4712_DxO.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "앙코르톰": {
      "src": "/images/spots/siemreap-f900ee93.jpg",
      "alt": "앙코르톰",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Satdeep Gill",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Bayon_temple_at_Angkor_Thom_01.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "타프롬": {
      "src": "/images/spots/siemreap-0196d8bc.jpg",
      "alt": "타프롬",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Diego Delso",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Ta_Phrom,_Angkor,_Camboya,_2013-08-16,_DD_41.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "톤레삽 호수": {
      "src": "/images/spots/siemreap-e83d126f.jpg",
      "alt": "톤레삽 호수",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "David Sim",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:The_floating_village-Tonle_Sap_lake.jpg",
        "license": "CC BY 2.0"
      }
    }
  },
  "singapore": {
    "가든스 바이 더 베이": {
      "src": "/images/spots/singapore-00f795cb.jpg",
      "alt": "가든스 바이 더 베이",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Dietmar Rabich",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Singapore_(SG),_Gardens_By_The_Bay_--_2019_--_4725.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "락사": {
      "src": "/images/spots/singapore-69bbd47c.jpg",
      "alt": "락사",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Giddy98",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Nyonya_Laksa.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "마리나 베이 샌즈": {
      "src": "/images/spots/singapore-47fa54d9.jpg",
      "alt": "마리나 베이 샌즈",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "This Photo was taken by Supanut Arunoprayote. Feel free t…",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Marina_Bay_Sands_(I).jpg",
        "license": "CC BY 4.0"
      }
    },
    "센토사섬": {
      "src": "/images/spots/singapore-7364a974.jpg",
      "alt": "센토사섬",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Grayswoodsurrey",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Siloso_Beach,_Sentosa.JPG",
        "license": "CC BY-SA 4.0"
      }
    },
    "차이나타운·리틀인디아": {
      "src": "/images/spots/singapore-609715c1.jpg",
      "alt": "차이나타운·리틀인디아",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Dietmar Rabich",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Singapore_(SG),_China_Town_--_2019_--_4524.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "치킨라이스": {
      "src": "/images/spots/singapore-food-2.jpg",
      "alt": "치킨라이스",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Dtarazona",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Arroz_chaufa_de_trucha_Huari_04102009.JPG",
        "license": "CC BY-SA 4.0"
      }
    },
    "칠리크랩": {
      "src": "/images/spots/singapore-7232e59a.jpg",
      "alt": "칠리크랩",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "megawatts86",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Chilli_crab-02.jpg",
        "license": "CC BY-SA 2.0"
      }
    }
  },
  "sydney": {
    "미트파이": {
      "src": "/images/spots/sydney-faff95cc.jpg",
      "alt": "미트파이",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Finbar.concaig",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Aussie_meat_pie_(cropped).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "본다이 비치": {
      "src": "/images/spots/sydney-a439b27c.jpg",
      "alt": "본다이 비치",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Dietmar Rabich",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sydney_(AU),_Bondi_Beach_--_2019_--_2354.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "블루마운틴": {
      "src": "/images/spots/sydney-ab5e6b81.jpg",
      "alt": "블루마운틴",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Unknown",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Blue_mountains_-_three_sisters.jpg",
        "license": "CC BY-SA 2.5"
      }
    },
    "시드니 오페라하우스": {
      "src": "/images/spots/sydney-37e6dd38.jpg",
      "alt": "시드니 오페라하우스",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Benh LIEU SONG (Flickr)",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sydney_Opera_House_and_Harbour_Bridge_Dusk_(2)_2019-06-21.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "플랫 화이트": {
      "src": "/images/spots/sydney-food-354e3275.jpg",
      "alt": "플랫 화이트",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "GeorgeMichaelFarewell",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Flat_white_coffee_with_pretty_feather_pattern.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "하버 브리지": {
      "src": "/images/spots/sydney-a267bf6f.jpg",
      "alt": "하버 브리지",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Servite et contribuere",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sydney_Harbour_Bridge-16_October_2025.jpg",
        "license": "CC0"
      }
    },
    "해산물": {
      "src": "/images/spots/sydney-b0ea34bb-v2.jpg",
      "alt": "해산물",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Kgbo",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Seafood_plater_at_Gold_Coast_Queensland,_Australia,_2019.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "taichung": {
    "버블티": {
      "src": "/images/spots/taichung-f11855f2.jpg",
      "alt": "버블티",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Battlesnake1",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Pearl_Milk_Tea_in_Chun_Shui_Tang.jpg",
        "license": "CC0"
      }
    },
    "태양병": {
      "src": "/images/spots/taichung-7786114a.jpg",
      "alt": "태양병",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Meguromaguro",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Suncake.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "펑자 야시장 먹거리": {
      "src": "/images/spots/taichung-5d23e881.jpg",
      "alt": "펑자 야시장 먹거리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "NevinThompson",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Yellow_food_stall_and_price_board,_Shilin_Night_Market,_Taipei,_June_2019.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "가오메이 습지": {
      "src": "/images/spots/taichung-ff0865db.jpg",
      "alt": "가오메이 습지",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Xavier Berlioux",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Windmills_in_Gaomei-ID555594017.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "펑자 야시장": {
      "src": "/images/spots/taichung-a8128782.jpg",
      "alt": "펑자 야시장",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Vlexo",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Crowds_on_Fuxing_Road_20120417_night.jpg",
        "license": "Public domain"
      }
    },
    "무지개 마을": {
      "src": "/images/spots/taichung-c8ac425c.jpg",
      "alt": "무지개 마을",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Zairon",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Taichung_Rainbow_Village_08.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "궁원안과": {
      "src": "/images/spots/taichung-dab7898c.jpg",
      "alt": "궁원안과",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "YangChen(TW)",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Miyahara_Eye_Hospital_20180301.jpg",
        "license": "CC BY 2.0"
      }
    }
  },
  "taipei": {
    "국립고궁박물원": {
      "src": "/images/spots/taipei-3c542341.jpg",
      "alt": "국립고궁박물원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Peellden",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:NationalPalace_MuseumFrontView.jpg",
        "license": "CC BY 3.0"
      }
    },
    "루러우판": {
      "src": "/images/spots/taipei-f454d84e.jpg",
      "alt": "루러우판",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jzest",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Lurou_fan(Taiwanese_cuisine).jpg",
        "license": "CC BY-SA 2.5"
      }
    },
    "버블티": {
      "src": "/images/spots/taipei-food-4.jpg",
      "alt": "버블티",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Oqmilteashop",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Classic_bubble_tea.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "샤오롱바오": {
      "src": "/images/spots/taipei-cce97229.jpg",
      "alt": "샤오롱바오",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Junhao!",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Xiao_Long_Bao_by_Junhao!.jpg",
        "license": "CC BY 2.0"
      }
    },
    "스린 야시장": {
      "src": "/images/spots/taipei-spot-2.jpg",
      "alt": "스린 야시장",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Unknown",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:ShiLin.jpg",
        "license": "CC BY-SA 2.0 tw"
      }
    },
    "우육면": {
      "src": "/images/spots/taipei-fd5d6058.jpg",
      "alt": "우육면",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Peachyeung316",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Beef_Noodles_soup_from_Jinyi_Beef_Noodle_Soup_Inn_in_Shenzhen.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "지우펀": {
      "src": "/images/spots/taipei-92c4b605.jpg",
      "alt": "지우펀",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Another Believer",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Jiufen_Zhaoling_Temple,_Taiwan,_2024.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "타이베이 101": {
      "src": "/images/spots/taipei-efbb0133.jpg",
      "alt": "타이베이 101",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "CEphoto, Uwe Aranas",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Taipei_Taiwan_Taipei-101-Tower-01.jpg",
        "license": "CC BY-SA 3.0"
      }
    }
  },
  "takamatsu": {
    "사누키 우동": {
      "src": "/images/spots/takamatsu-b5d6c932.jpg",
      "alt": "사누키 우동",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "open-arms",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sanuki_udon_by_open-arms.jpg",
        "license": "CC BY 2.0"
      }
    },
    "호네쓰키도리": {
      "src": "/images/spots/takamatsu-0eac3e1a.jpg",
      "alt": "호네쓰키도리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "shinji_w",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Honetsukidori_Ikkaku_-_Aug_5,_2012.jpg",
        "license": "CC BY 2.0"
      }
    },
    "와산본": {
      "src": "/images/spots/takamatsu-0db2473b.jpg",
      "alt": "와산본",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "夢の散歩",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:%E5%92%8C%E8%8F%93%E5%AD%901261441.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "리쓰린 공원": {
      "src": "/images/spots/takamatsu-9d48da46.jpg",
      "alt": "리쓰린 공원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "ブルーノ・プラス",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Ritsurin_garden_kangetsu_bridge.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "다마모 공원": {
      "src": "/images/spots/takamatsu-5bfc9ffe.jpg",
      "alt": "다마모 공원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "663highland",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Takamatsu_castle09s3872.jpg",
        "license": "CC BY 2.5"
      }
    },
    "나오시마": {
      "src": "/images/spots/takamatsu-2d38be88.jpg",
      "alt": "나오시마",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "663highland",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Benesse_house01s3200.jpg",
        "license": "CC BY 2.5"
      }
    },
    "곤피라 신사": {
      "src": "/images/spots/takamatsu-12559107.jpg",
      "alt": "곤피라 신사",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Immanuelle",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Kotohira-g%C5%AB-3.jpg",
        "license": "CC BY 4.0"
      }
    }
  },
  "tashkent": {
    "레기스탄 광장": {
      "src": "/images/spots/tashkent-spot-1.jpg",
      "alt": "레기스탄 광장",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Bobyrr",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Registan_square2014.JPG",
        "license": "CC BY-SA 4.0"
      }
    },
    "삼사": {
      "src": "/images/spots/tashkent-food-203db8e1.jpg",
      "alt": "삼사",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Ji-Elle",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Ouzb%C3%A9kistan-Samsas.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "샤슬릭": {
      "src": "/images/spots/tashkent-food-3.jpg",
      "alt": "샤슬릭",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Игоревич",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Shashlik.jpg",
        "license": "Public domain"
      }
    },
    "샤히 진다 영묘군": {
      "src": "/images/spots/tashkent-09a75f2c.jpg",
      "alt": "샤히 진다 영묘군",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Petar Milošević",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Shah-i-Zinda,_Samarkand_(Shohi-Zinda_majmuasi,_Samarqand,_%D0%A8%D0%B0%D1%85%D0%B8_%D0%97%D0%B8%D0%BD%D0%B4%D0%B0).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "초르수 바자르": {
      "src": "/images/spots/tashkent-3d0b41a2.jpg",
      "alt": "초르수 바자르",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Panpanchik",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sopol_haykalcha._Chorsu_bozor.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "타슈켄트 지하철": {
      "src": "/images/spots/tashkent-ed22339a.jpg",
      "alt": "타슈켄트 지하철",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Tim Adams",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Beruni_station_of_Tashkent_Metro_on_Uzbekistan_Line_in_Tashkent_Uzbekistan.jpg",
        "license": "CC BY 4.0"
      }
    },
    "플로프(오시)": {
      "src": "/images/spots/tashkent-9330d610.jpg",
      "alt": "플로프(오시)",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jost Wagner",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Afghan_Palo.jpg",
        "license": "CC BY-SA 1.0"
      }
    }
  },
  "tokyo": {
    "라멘": {
      "src": "/images/spots/tokyo-5f8962d2.jpg",
      "alt": "라멘",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Andy Li",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Shoyu_ramen_-_Goemon_Ramen_Bar_2024-01-26.jpg",
        "license": "CC0"
      }
    },
    "롯폰기 미술관 거리": {
      "src": "/images/spots/tokyo-a95489f2.jpg",
      "alt": "롯폰기 미술관 거리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "David Kernan",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Minato_City,_Tokyo,_Japan.jpg",
        "license": "CC BY 4.0"
      }
    },
    "몬자야키": {
      "src": "/images/spots/tokyo-95aeec52.jpg",
      "alt": "몬자야키",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "SphericalKat",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Monjayaki_on_Flower_Road,_Koiwa.jpg",
        "license": "CC BY 4.0"
      }
    },
    "스시": {
      "src": "/images/spots/tokyo-f5ff17f3.jpg",
      "alt": "스시",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Wilfredor",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sashimi_of_S%C3%A3o_Paulo.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "시부야 스크램블 교차로": {
      "src": "/images/spots/tokyo-spot-1.jpg",
      "alt": "시부야 스크램블 교차로",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Kakidai",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:2019_Shibuya_Crossing_-_Shibuya_Scramble_Square_-_SHIBUYA_SKY_1.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "신주쿠": {
      "src": "/images/spots/tokyo-spot-3.jpg",
      "alt": "신주쿠",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "663highland",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Shinjuku01s2880.jpg",
        "license": "CC BY 2.5"
      }
    },
    "아사쿠사 센소지": {
      "src": "/images/spots/tokyo-spot-2.jpg",
      "alt": "아사쿠사 센소지",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Ajay Suresh from New York, NY, USA",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sensoji_Temple_(40909716384).jpg",
        "license": "CC BY 2.0"
      }
    },
    "텐동": {
      "src": "/images/spots/tokyo-food-4.jpg",
      "alt": "텐동",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "udono from Tokyo",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Tendon_by_udono_in_Tokyo.jpg",
        "license": "CC BY-SA 2.0"
      }
    }
  },
  "toronto": {
    "CN 타워": {
      "src": "/images/spots/toronto-spot-1.jpg",
      "alt": "CN 타워",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Wladyslaw",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Toronto_-_ON_-_Toronto_Harbourfront7.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "나이아가라 폭포 당일 여행": {
      "src": "/images/spots/toronto-9fe48591.jpg",
      "alt": "나이아가라 폭포 당일 여행",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Quistnix",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Niagara_watervallen_canada.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "버터 타르트": {
      "src": "/images/spots/toronto-c791224c.jpg",
      "alt": "버터 타르트",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Alex Lozupone",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:ButtertartS1360020.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "세인트로렌스 마켓": {
      "src": "/images/spots/toronto-72f4ee92.jpg",
      "alt": "세인트로렌스 마켓",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Canmenwalker",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:St_Lawerence_South_Market_Exterior_202112.jpg",
        "license": "CC BY 4.0"
      }
    },
    "토론토 아일랜드": {
      "src": "/images/spots/toronto-f33bb8d7.jpg",
      "alt": "토론토 아일랜드",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "JK Liu",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Toronto_Islands_2026-10-31.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "푸틴": {
      "src": "/images/spots/toronto-a63f0b9c.jpg",
      "alt": "푸틴",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Camelia.boban",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Food_at_WIkimanian_2017_02.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "피밀 베이컨 샌드위치": {
      "src": "/images/spots/toronto-15e09d3a-v2.jpg",
      "alt": "피밀 베이컨 샌드위치",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Leventio",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Peameal_bacon_sandwich.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "ulaanbaatar": {
    "간단 사원": {
      "src": "/images/spots/ulaanbaatar-b269b40e.jpg",
      "alt": "간단 사원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Pierre André Leclercq",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Oulan-Bator.-_Queti_in_Gandan_Monastery.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "보즈": {
      "src": "/images/spots/ulaanbaatar-b66c53eb.jpg",
      "alt": "보즈",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "KQuhen",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Banshtai_tsai_Khaan_Buuz_01.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "수테차": {
      "src": "/images/spots/ulaanbaatar-5d3a8418.jpg",
      "alt": "수테차",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "user:takoradee",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Tsai.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "수흐바타르 광장": {
      "src": "/images/spots/ulaanbaatar-d465a68b.jpg",
      "alt": "수흐바타르 광장",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Ts. Yesui",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Panaromic_view_of_Sukhbaatar_square_in_Mongolia.jpg",
        "license": "CC0"
      }
    },
    "칭기스칸 기마상": {
      "src": "/images/spots/ulaanbaatar-00a12fae.jpg",
      "alt": "칭기스칸 기마상",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Zazaa Mongolia",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Chinggis_Khaan_statue_Complex.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "테를지 국립공원": {
      "src": "/images/spots/ulaanbaatar-02ac0769.jpg",
      "alt": "테를지 국립공원",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "yeowatzup",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Gorkhi-Terelj_National_Park,_Mongolia_(149195965).jpg",
        "license": "CC BY 2.0"
      }
    },
    "허르헉": {
      "src": "/images/spots/ulaanbaatar-36bd8f71.jpg",
      "alt": "허르헉",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Brücke-Osteuropa",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Khorkhog_2.JPG",
        "license": "Public domain"
      }
    }
  },
  "vancouver": {
    "개스타운": {
      "src": "/images/spots/vancouver-69af2e39.jpg",
      "alt": "개스타운",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Xicotencatl",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Gastown-8.JPG",
        "license": "CC BY-SA 4.0"
      }
    },
    "그랜빌 아일랜드": {
      "src": "/images/spots/vancouver-30144cbd.jpg",
      "alt": "그랜빌 아일랜드",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Xicotencatl",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Granville_Island_Vancouver_04.JPG",
        "license": "CC BY-SA 4.0"
      }
    },
    "나나이모 바": {
      "src": "/images/spots/vancouver-food-3.jpg",
      "alt": "나나이모 바",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Stephanie Spencer",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Nanaimo_bar.JPG",
        "license": "CC BY 2.5"
      }
    },
    "스탠리 파크": {
      "src": "/images/spots/vancouver-spot-1.jpg",
      "alt": "스탠리 파크",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "squeakymarmot",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Stanley_Park_SqueakyMarmot_December_17,_2006.jpg",
        "license": "CC BY 2.0"
      }
    },
    "연어 요리": {
      "src": "/images/spots/vancouver-e2a8ccba.jpg",
      "alt": "연어 요리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Daderot",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Grilled_salmon_and_asparagus_on_rice_-_Boston,_Massachusetts.jpg",
        "license": "CC0"
      }
    },
    "카필라노 서스펜션 브리지": {
      "src": "/images/spots/vancouver-018daf55.jpg",
      "alt": "카필라노 서스펜션 브리지",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Markus Säynevirta",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Capilano_Suspension_Bridge,_Vancouver,_Canada_(July_2016)_1.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "푸틴": {
      "src": "/images/spots/vancouver-a63f0b9c.jpg",
      "alt": "푸틴",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Camelia.boban",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Food_at_WIkimanian_2017_02.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "venice": {
    "치케티": {
      "src": "/images/spots/venice-0f039928.jpg",
      "alt": "치케티",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Benreis",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Cicchetti_Venezia_(3).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "오징어 먹물 파스타": {
      "src": "/images/spots/venice-2ba06816.jpg",
      "alt": "오징어 먹물 파스타",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "毒島みるく",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Spaghetti_(nero_di_seppia)_of_Saizeriya_(trim).jpg",
        "license": "CC0"
      }
    },
    "티라미수": {
      "src": "/images/spots/venice-d3ff1b7f.jpg",
      "alt": "티라미수",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Sharon Chen from Austin, United States",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Classic_Italian_Tiramisu-3_(29989504485).jpg",
        "license": "CC BY 2.0"
      }
    },
    "두칼레 궁전": {
      "src": "/images/spots/venice-1cfc6599.jpg",
      "alt": "두칼레 궁전",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Didier Descouens",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:(Venice)_Doge%27s_Palace_facing_the_sea.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "리알토 다리": {
      "src": "/images/spots/venice-e6f6957f.jpg",
      "alt": "리알토 다리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "kallerna",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Ponte_di_Rialto_Venice_1.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "부라노 섬": {
      "src": "/images/spots/venice-accea5a8.jpg",
      "alt": "부라노 섬",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "kallerna",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Burano_Venice_4.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "산마르코 광장·대성당": {
      "src": "/images/spots/venice-a948fcc9.jpg",
      "alt": "산마르코 광장·대성당",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Yair Haklai",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Facade_of_St._Mark%27s_Basilica-Venice.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "vienna": {
    "멜랑주": {
      "src": "/images/spots/vienna-f1e87cbf.jpg",
      "alt": "멜랑주",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Rüdiger Wölk",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Wiener_Melange_0363wien_img_9691.jpg",
        "license": "CC BY-SA 2.0 de"
      }
    },
    "벨베데레 궁전": {
      "src": "/images/spots/vienna-0d7d93c8.jpg",
      "alt": "벨베데레 궁전",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Diego Delso",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Palacio_Belvedere,_Viena,_Austria,_2020-02-01,_DD_93-95_HDR.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "비너 슈니첼": {
      "src": "/images/spots/vienna-food-1.jpg",
      "alt": "비너 슈니첼",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Kobako",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Wiener-Schnitzel02.jpg",
        "license": "CC BY-SA 2.5"
      }
    },
    "빈 국립 오페라": {
      "src": "/images/spots/vienna-29c0437f.jpg",
      "alt": "빈 국립 오페라",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "P e z i",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Staatsoper_Wien_DSC_5273w.jpg",
        "license": "CC BY-SA 3.0 at"
      }
    },
    "쇤브룬 궁전": {
      "src": "/images/spots/vienna-fd9e5c15.jpg",
      "alt": "쇤브룬 궁전",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "C.Stadler/Bwag",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Wien_-_Schloss_Sch%C3%B6nbrunn.JPG",
        "license": "CC BY-SA 4.0"
      }
    },
    "슈테판 대성당": {
      "src": "/images/spots/vienna-c1800a7f.jpg",
      "alt": "슈테판 대성당",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "C.Stadler/Bwag",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Wien_-_Stephansdom_(1).JPG",
        "license": "CC BY-SA 4.0"
      }
    },
    "자허토르테": {
      "src": "/images/spots/vienna-5178df4c.jpg",
      "alt": "자허토르테",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "David Monniaux",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Sachertorte_DSC03027.JPG",
        "license": "CC BY-SA 3.0"
      }
    }
  },
  "vientiane": {
    "랍": {
      "src": "/images/spots/vientiane-4827b4d5.jpg",
      "alt": "랍",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Sodanie Chea from Norwalk, Ca, United States",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Day_224-_Chicken_Larb_(7947748382).jpg",
        "license": "CC BY 2.0"
      }
    },
    "카오삐약": {
      "src": "/images/spots/vientiane-5f568114.jpg",
      "alt": "카오삐약",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Spencer",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Khao_piak_sen.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "카오지 빠떼": {
      "src": "/images/spots/vientiane-3b53d2ce.jpg",
      "alt": "카오지 빠떼",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jpatokal",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Khao_ji_patte_breakfast.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "파탓루앙": {
      "src": "/images/spots/vientiane-6947c710.jpg",
      "alt": "파탓루앙",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Benh LIEU SONG",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Pha_That_Luang_Vientiane_Laos_Wikimedia_Commons.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "빠뚜싸이": {
      "src": "/images/spots/vientiane-51a99f79.jpg",
      "alt": "빠뚜싸이",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Gerd Eichmann",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Vientiane-Patu_Xay-10-Allee-gje.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "왓 시사켓": {
      "src": "/images/spots/vientiane-af5c07ef.jpg",
      "alt": "왓 시사켓",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Basile Morin",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Wat_Si_Saket_in_its_paved_courtyard_Vientiane_Laos.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "블루라군": {
      "src": "/images/spots/vientiane-6475b74e.jpg",
      "alt": "블루라군",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Gonzo Gooner",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Blue_Lagoon_at_Vang_Vieng_-_panoramio.jpg",
        "license": "CC BY 3.0"
      }
    }
  },
  "xian": {
    "대안탑": {
      "src": "/images/spots/xian-9a087a36.jpg",
      "alt": "대안탑",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Alex Kwok",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Giant_Wild_Goose_Pagoda.jpg",
        "license": "CC BY-SA 3.0"
      }
    },
    "러우자모": {
      "src": "/images/spots/xian-food-3.jpg",
      "alt": "러우자모",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Gary Soup",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Roujiamo.jpg",
        "license": "CC BY 2.0"
      }
    },
    "뱡뱡면": {
      "src": "/images/spots/xian-6eb83891.jpg",
      "alt": "뱡뱡면",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "N509FZ",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Biang_Biang_Noodles_at_Qintangyizhan,_Tianzhu,_Beijing_(20200412133323).jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "병마용": {
      "src": "/images/spots/xian-spot-1.jpg",
      "alt": "병마용",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "user:Robin Chen",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Xian_museum.jpg",
        "license": "Public domain"
      }
    },
    "시안 성벽": {
      "src": "/images/spots/xian-spot-2.jpg",
      "alt": "시안 성벽",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Unknown",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:XiAn_CityWall_DiLou.jpg",
        "license": "CC BY-SA 1.0"
      }
    },
    "양러우파오모": {
      "src": "/images/spots/xian-4e23edcf.jpg",
      "alt": "양러우파오모",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Danielinblue",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Yangrou_Paomo.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "회족 거리": {
      "src": "/images/spots/xian-637d7b63.jpg",
      "alt": "회족 거리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Qianeal",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Xi%27an_Muslim_Quarter.jpg",
        "license": "CC BY-SA 4.0"
      }
    }
  },
  "zhangjiajie": {
    "금편계곡": {
      "src": "/images/spots/zhangjiajie-c19965a6.jpg",
      "alt": "금편계곡",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "gdczjkk",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:%E9%87%91%E9%9E%AD%E6%BA%AA_-_panoramio.jpg",
        "license": "CC BY 3.0"
      }
    },
    "라러우": {
      "src": "/images/spots/zhangjiajie-2f36828a.jpg",
      "alt": "라러우",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Breaknet2025",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Janvier_2019_-_Chengdu_-_Vente_de_larou_pour_le_Nouvel_an_lunaire.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "삼하과": {
      "src": "/images/spots/zhangjiajie-57b69ce3.jpg",
      "alt": "삼하과",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "1402Dragon Pool",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Dry_pot_chicken.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "원가계": {
      "src": "/images/spots/zhangjiajie-83583576.jpg",
      "alt": "원가계",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Rocio Gil",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Stunning_rock_formations_in_Bailong_(%E7%99%BD%E9%BE%99%EF%BC%89Yuanjiajie_%EF%BC%88%E8%A2%81%E5%AE%B6%E7%95%8C%EF%BC%89scenic_area.jpg",
        "license": "CC BY-SA 4.0"
      }
    },
    "천문산·천문동": {
      "src": "/images/spots/zhangjiajie-af13f90a.jpg",
      "alt": "천문산·천문동",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "xiquinhosilva",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Tianmen_38330-Zhangjiajie_(49047525877).jpg",
        "license": "CC BY 2.0"
      }
    },
    "천자산": {
      "src": "/images/spots/zhangjiajie-306a08f1.jpg",
      "alt": "천자산",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Jörg Radestock",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:China_Tianzi_Gebirge.JPG",
        "license": "CC BY-SA 3.0"
      }
    },
    "후난 요리": {
      "src": "/images/spots/zhangjiajie-4ed3ffc5.jpg",
      "alt": "후난 요리",
      "width": 480,
      "height": 360,
      "credit": {
        "author": "Prince Roy",
        "source": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Hunan_Cured_Ham.jpg",
        "license": "CC BY-SA 2.0"
      }
    }
  }
};

export function getSpotImage(slug: string, name: string): ImageAsset | undefined {
  return spotImages[slug]?.[name];
}
