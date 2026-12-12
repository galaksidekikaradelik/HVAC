/* =========================================
   SPAREHVAC
   07 — FİLTRLƏR VƏ HAVA KOMPONENTLƏRİ
========================================= */

function createSlug(value) {
  return value
    .toLocaleLowerCase('az')
    .replace(/ə/g, 'e')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ü/g, 'u')
    .replace(/ğ/g, 'g')
    .replace(/ş/g, 's')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function createGroup(
  id,
  title,
  slug,
  description,
  items,
  note = '',
  expectedChildren = items.length
) {
  return {
    id,
    title,
    slug,
    description,
    note,
    expectedChildren,

    children: items.map(([code, title, english]) => ({
      id: `${id}.${code}`,
      title,
      english,
      slug: createSlug(title),
    })),
  }
}

export const AIR_FILTERS_GROUPS = [

  /* =======================================
     07.01 — PANEL & OEM FILTERS
  ======================================= */

  createGroup(
    '07.01',
    'Panel, ilkin və OEM cihaz filtrləri',
    'panel-ilkin-ve-oem-cihaz-filtrleri',
    'İlkin hava filtrasiyası və HVAC cihazları üçün OEM filtrlər.',
    [
      [
        '01',
        'Düz panel filtrlər',
        'Flat Panel Filters',
      ],
      [
        '02',
        'Qatlı panel filtrlər',
        'Pleated Panel Filters',
      ],
      [
        '03',
        'Yuyula bilən metal və tor filtrlər',
        'Washable Metal / Mesh Filters',
      ],
      [
        '04',
        'Filtr materialları və rulonlar',
        'Filter Media Pads / Rolls',
      ],
      [
        '05',
        'Split, VRF və Fan-Coil OEM filtrləri',
        'OEM Indoor Unit Filters',
      ],
    ],
    'OEM cihaz filtri ilə standart AHU panel filtri ayrı məhsul tipidir. Ölçülər, filtr səmərəliliyi, media və cihaz uyğunluğu əsas parametrlərdir.'
  ),

  /* =======================================
     07.02 — BAG, COMPACT & CARTRIDGE
  ======================================= */

  createGroup(
    '07.02',
    'Torba, kompakt və kartric filtrlər',
    'torba-kompakt-ve-kartric-filtrler',
    'Havalandırma sistemləri üçün torba, kompakt və kartric tipli filtrlər.',
    [
      [
        '01',
        'Torba filtrlər',
        'Bag / Pocket Filters',
      ],
      [
        '02',
        'V-formalı kompakt filtrlər',
        'V-Bank Filters',
      ],
      [
        '03',
        'Qutu tipli kompakt filtrlər',
        'Compact Box Filters',
      ],
      [
        '04',
        'Sərt korpuslu hüceyrə filtrləri',
        'Rigid Cell Filters',
      ],
      [
        '05',
        'Silindrik hava filtr kartricləri',
        'Cylindrical Air Filter Cartridges',
      ],
    ],
    'Torba sayı, filtr dərinliyi, nominal hava sərfi və verilmiş hava sərfində təzyiq itkisi məhsul variantını müəyyənləşdirən vacib məlumatlardır.'
  ),

  /* =======================================
     07.03 — EPA / HEPA / ULPA
  ======================================= */

  createGroup(
    '07.03',
    'EPA, HEPA və ULPA filtrlər',
    'epa-hepa-ve-ulpa-filtrler',
    'Yüksək səmərəlilikli hava filtrasiyası üçün EPA, HEPA və ULPA filtrlər.',
    [
      [
        '01',
        'EPA yüksək effektivlikli filtrlər',
        'EPA E10–E12 Filters',
      ],
      [
        '02',
        'Qutu tipli HEPA filtrlər',
        'Box-Type HEPA Filters',
      ],
      [
        '03',
        'Terminal və Mini-Pleat HEPA filtrlər',
        'Terminal / Mini-Pleat HEPA Filters',
      ],
      [
        '04',
        'ULPA filtrlər',
        'ULPA U15–U17 Filters',
      ],
    ],
    'E/H/U sinfi, EN 1822 və ya ISO 29463 üzrə uyğunluq, sızdırmazlıq tipi və mövcud fərdi sınaq sertifikatı ayrılıqda saxlanılmalıdır.'
  ),

  /* =======================================
     07.04 — CARBON & SPECIAL FILTERS
  ======================================= */

  createGroup(
    '07.04',
    'Aktiv karbon və xüsusi təyinatlı filtrlər',
    'aktiv-karbon-ve-xususi-teyinatli-filtrler',
    'Qaz, qoxu və xüsusi çirkləndiricilər üçün hava filtrləri.',
    [
      [
        '01',
        'Aktiv karbon panel və kompakt filtrlər',
        'Activated Carbon Panel / Compact Filters',
      ],
      [
        '02',
        'Aktiv karbon silindr və kartriclər',
        'Carbon Cylinders / Cartridges',
      ],
      [
        '03',
        'Kimyəvi hopdurulmuş molekulyar filtrlər',
        'Chemically Impregnated Molecular Filters',
      ],
      [
        '04',
        'Yüksək temperatura davamlı hava filtrləri',
        'High-Temperature Air Filters',
      ],
      [
        '05',
        'Yağ dumanı və aerozol ayırıcı filtrlər',
        'Mist / Coalescing Filters',
      ],
    ],
    'Qaz və qoxu filtrasiya performansı partikül filtr sinfi ilə eyni göstərici deyil. ISO 10121 kimi müvafiq sınaq məlumatları ayrıca saxlanılmalıdır.'
  ),

  /* =======================================
     07.05 — KITCHEN & ELECTROSTATIC
  ======================================= */

  createGroup(
    '07.05',
    'Mətbəx və elektrostatik filtrasiya komponentləri',
    'metbex-ve-elektrostatik-filtrasiya-komponentleri',
    'Mətbəx havalandırması və elektrostatik filtrasiya sistemlərinin hissələri.',
    [
      [
        '01',
        'Paslanmaz polad labirint yağ filtrləri',
        'Stainless Steel Baffle Grease Filters',
      ],
      [
        '02',
        'Çoxqatlı metal yağ tutucu filtrlər',
        'Metal Mesh Grease Filters',
      ],
      [
        '03',
        'Elektrostatik toplama hüceyrələri',
        'ESP Collector Cells',
      ],
      [
        '04',
        'Elektrostatik sistemlərin ilkin və son filtrləri',
        'ESP Pre-Filters / Post-Filters',
      ],
      [
        '05',
        'Elektrostatik filtr elektrod və izolyator dəstləri',
        'ESP Electrode / Insulator Kits',
      ],
    ],
    'Elektrostatik filtrin ayrıca satılan elektrik qida modulu 03-cü kateqoriyada, toplama hüceyrəsi və mexaniki filtr hissələri isə burada saxlanılacaq.'
  ),

  /* =======================================
     07.06 — AIRFLOW CONTROL DAMPERS
  ======================================= */

  createGroup(
    '07.06',
    'Hava axını tənzimləyici klapanlar',
    'hava-axini-tenzimleyici-klapanlar',
    'Hava sərfinin tənzimlənməsi və bağlanması üçün damper mexanizmləri.',
    [
      [
        '01',
        'Əl ilə tənzimlənən balans klapanları',
        'Manual Volume Control Dampers',
      ],
      [
        '02',
        'Motorlaşdırılmış bağlama klapanı komplektləri',
        'Motorised Shut-Off Dampers',
      ],
      [
        '03',
        'Geri axının qarşısını alan klapanlar',
        'Backdraft / Non-Return Dampers',
      ],
      [
        '04',
        'Təzyiq boşaltma klapanları',
        'Pressure Relief Dampers',
      ],
      [
        '05',
        'Yüksək sızdırmazlıqlı bağlama klapanları',
        'Airtight / Gas-Tight Dampers',
      ],
      [
        '06',
        'Qarışdırma və resirkulyasiya hava klapanları',
        'Mixing / Recirculation Dampers',
      ],
    ],
    'Tam damper mexanizmi 07.06-da, ayrıca satılan elektrik aktuatoru 05.08-də yerləşəcək.'
  ),

  /* =======================================
     07.07 — FIRE & SMOKE DAMPERS
  ======================================= */

  createGroup(
    '07.07',
    'Yanğın və tüstü damperləri',
    'yangin-ve-tustu-damperleri',
    'Yanğın və tüstü idarəetməsi üçün damperlər və təsdiqlənmiş dəstlər.',
    [
      [
        '01',
        'Termik buraxılış mexanizmli yanğın damperləri',
        'Fusible-Link Fire Dampers',
      ],
      [
        '02',
        'Motorlaşdırılmış yanğın damperləri',
        'Motorised Fire Dampers',
      ],
      [
        '03',
        'Tüstü idarəetmə damperləri',
        'Smoke Control Dampers',
      ],
      [
        '04',
        'Sertifikatlaşdırılmış kombinə yanğın/tüstü damperləri',
        'Certified Combined Fire / Smoke Assemblies',
      ],
      [
        '05',
        'Təsdiqlənmiş OEM termik buraxılış və mexanizm dəstləri',
        'Approved OEM Release / Repair Kits',
      ],
    ],
    'Yanğın damperi ilə tüstü idarəetmə damperi funksional olaraq eyni məhsul deyil. Sertifikat, təsnifat, montaj şəraiti və təsdiqlənmiş komplektasiya uyğunluğu məcburi yoxlanılmalıdır.'
  ),

  /* =======================================
     07.08 — VAV & CAV
     Third-level names not supplied yet.
  ======================================= */

  createGroup(
    '07.08',
    'VAV və CAV hava sərfi idarəetmə qurğuları',
    'vav-ve-cav-hava-serfi-idareetme-qurgulari',
    'VAV və CAV hava sərfi idarəetmə avadanlıqları.',
    [],
    '',
    4
  ),

  /* =======================================
     07.09 — AIR DISTRIBUTION
     Third-level names not supplied yet.
  ======================================= */

  createGroup(
    '07.09',
    'Hava paylayıcıları və xarici jalüzlər',
    'hava-paylayicilari-ve-xarici-jaluzler',
    'Hava paylama və xarici hava giriş-çıxış komponentləri.',
    [],
    '',
    8
  ),

  /* =======================================
     07.10 — SILENCERS & ACCESSORIES
     Third-level names not supplied yet.
  ======================================= */

  createGroup(
    '07.10',
    'Səs zəiflədicilər, filtr korpusları və aksesuarlar',
    'ses-zeiflediciler-filtr-korpuslari-ve-aksesuarlar',
    'Havalandırma üçün səs zəiflədicilər, filtr korpusları və aksesuarlar.',
    [],
    '',
    6
  ),
]

export function getAirFiltersGroup(slug) {
  return AIR_FILTERS_GROUPS.find(
    (group) => group.slug === slug
  )
}

export function getAirFiltersSubcategory(groupSlug, childSlug) {
  return getAirFiltersGroup(groupSlug)?.children.find(
    (child) => child.slug === childSlug
  )
}