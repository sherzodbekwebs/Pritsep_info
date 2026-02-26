import React, { useState, useMemo } from 'react';
import { Search, Filter, Truck, Info, CheckCircle, ChevronRight, X, Globe } from 'lucide-react';
import logo from './assets/light.png';

// 1. TO'LIQ DATA (13 ta obyekt)
const TRAILERS_DATA = [
  {
    id: "38", category: "5", type_label: "samosval", name: "Полуприцеп самосвальный 27 м3 ST-52", price: "442 400 000 сум", engine: "x", power: "x", fuel: "x", tank: "x", formula: "3-осная", load: "36", Объём: "27", package: "x", img: "/images/37.jpg",
    Наличие_фирменного_сервиса: "8 аттестованных сервисов для обслуживания и ремонта возможность организации выездного сервиса ",
    Доступность_ЗЧ: "Склад запасных частей в г. Самарканд",
    Финансирование_лизинг_рассрочка: "Первоначальный взнос 25% (110 600 000), годовая ставка 20% , срок 36 месяцев",
    Эксплуатационные_свойтва: "1 год гарантии без ограничения по пробегу, Ось FOX (аналог SAF) тормозная система KNORR BREMSE, обслуживание осей раз в 150 тыс км, металл кузова хардокс",
    Стоимость_владения_в_год: "10 млн", Объем_кузова: "27 м3", Масса_снаряженного_полуприцепа: "8 300 кг", Масса_перевозимого_груза: "27 000 кг", Полная_масса_полуприцеpa: "35 300 кг"
  },
  {
    id: "39", category: "5", type_label: "tent", name: "Полуприцеп шторно тентовый 16,5 метр 3 осный", price: "588 000 000 сум", engine: "x", power: "x", fuel: "x", tank: "x", formula: "3-осная", load: "31,1", Объём: "110", package: "x", img: "/images/38.jpg",
    Наличие_фирменного_сервиса: "8 аттестованных сервисов для обслуживания и ремонта",
    Доступность_ЗЧ: "Склад запасных частей в г. Самарканд",
    Финансирование_лизинг_рассрочка: "Первоначальный взнос 25% (147 600 000), годовая ставка 20% , срок 36 месяцев",
    Эксплуатационные_свойтва: "1 год гарантии, Оси SAF, тормозная система KNORR BREMSE, подъемная ось",
    Стоимость_владения_в_год: "10 млн", Объем_кузова: "110 м3", Масса_снаряженного_полуприцепа: "7 900 кг", Масса_перевозимого_груза: "24 600 кг", Полная_масса_полуприцеpa: "32 500 кг"
  },
  {
    id: "40", category: "5", type_label: "tent", name: "Полуприцеп шторно тентовый 16,5 метр 4 осный", price: "672 000 000 сум", engine: "x", power: "x", fuel: "x", tank: "x", formula: "4-осная", load: "39,4", Объём: "110", package: "x", img: "/images/39.jpg",
    Наличие_фирменного_сервиса: "8 аттестованных сервисов",
    Доступность_ЗЧ: "Склад запасных частей в г. Самарканд",
    Финансирование_лизинг_рассрочка: "Первоначальный взнос 25% (168 000 000), годовая ставка 20% , срок 36 месяцев",
    Эксплуатационные_свойтва: "1 год гарантии, Оси SAF, 4-осная система для тяжелых грузов",
    Стоимость_владения_в_год: "10 млн", Obъем_кузова: "110 м3", Масса_снаряженного_полуприцепа: "8 600 кг", Масса_перевозимого_груза: "28 000 кг", Полная_масса_полуприцеpa: "36 600 кг"
  },
  {
    id: "41", category: "5", type_label: "samosval", name: "Полуприцеп самосвальный 33 м3", price: "509 600 000 сум", engine: "x", power: "x", fuel: "x", tank: "x", formula: "3-осная", load: "36", Объём: "33", package: "x", img: "/images/40.png",
    Наличие_фирменного_сервиса: "8 аттестованных сервисов",
    Доступность_ЗЧ: "г. Самарканд",
    Финансирование_лизинг_рассрочка: "Первоначальный взнос 25% (127 400 000)",
    Эксплуатационные_свойтва: "Ось FOX, KNORR BREMSE, металл Хардокс, гидросистема GidroTip",
    Стоимость_владения_в_год: "10 млн", Obъем_кузова: "33 м3", Масса_снаряженного_полуприцепа: "8 600 кг", Масса_перевозимого_груза: "23 900 кг", Полная_масса_полуприцеpa: "32 500 кг"
  },
  {
    id: "42", category: "5", type_label: "samosval", name: "Прицеп самосвальный 16м3", price: "386 400 000 сум", formula: "3-осная", load: "40", Объём: "16", img: "/images/41.png",
    Наличие_фирменного_сервиса: "8 аттестованных сервисов",
    Доступность_ЗЧ: "г. Самарканд",
    Финансирование_лизинг_рассрочка: "Первоначальный взнос 25% (96 600 000)",
    Эксплуатационные_свойтва: "Ось FOX, металл Хардокс",
    Стоимость_владения_в_год: "10 млн", Obъем_кузова: "16 м3", Масса_снаряженного_полуприцепа: "7 000 кг", Масса_перевозимого_груза: "17 000 кг", Полная_масса_полуприцеpa: "24 000 кг"
  },
  {
    id: "43", category: "5", type_label: "samosval", name: "Полуприцеп самосвал зерновоз 35м3", price: "408 800 000 сум", formula: "3-осная", load: "30", Объём: "35",
    img: "/images/pritsep.png",
    Наличие_фирменного_сервиса: "8 аттестованных сервисов",
    Доступность_ЗЧ: "г. Самарканд",
    Финансирование_лизинг_рассрочка: "Первоначальный взнос 25% (102 200 000)",
    Эксплуатационные_свойтва: "Ось FOX, KNORR BREMSE, кузов для зерна",
    Стоимость_владения_в_год: "10 млн", Obъем_кузова: "35 м3", Масса_снаряженного_полуприцепа: "8 300 кг", Масса_перевозимого_груза: "26 000 кг", Полная_масса_полуприцеpa: "34 300 кг"
  },
  {
    id: "44", category: "5", type_label: "tent", name: "Полуприцеп тентовый 92м3", price: "504 000 000 сум", formula: "3-осная", load: "31,1", Объём: "92", img: "/images/43.png",
    Наличие_фирменного_сервиса: "8 аттестованных сервисов",
    Доступность_ЗЧ: "г. Самарканд",
    Финансирование_лизинг_рассрочка: "Первоначальный взнос 25% (126 000 000)",
    Эксплуатационные_свойтва: "1 год гарантии, Оси SAF, подъемная ось",
    Стоимость_владения_в_год: "10 млн", Obъем_кузова: "92 м3", Масса_снаряженного_полуприцепа: "6 500 кг", Масса_перевозимого_груза: "26 000 кг", Полная_масса_полуприцеpa: "32 500 кг"
  },
  {
    id: "45", category: "5", type_label: "konteyner", name: "Полуприцеп контейнеровоз бортовой", price: "364 000 000 сум", formula: "3-осная", load: "30,5", Объём: "30,5", img: "/images/44.png",
    Наличие_фирменного_сервиса: "8 аттестованных сервисов",
    Доступность_ЗЧ: "Самарканд",
    Финансирование_лизинг_рассрочка: "25% (91 000 000), 36 oy",
    Эксплуатационные_свойтва: "1 год гарантии, Оси SAF, SESAM nadstroyka",
    Стоимость_владения_в_год: "10 млн", Obъем_кузова: "30,5 m3", Масса_снаряженного_полуприцепа: "7 600 кг", Масса_перевозимого_груза: "26 900 кг", Полная_масса_полуприцеpa: "34 500 кг"
  },
  {
    id: "46", category: "5", type_label: "konteyner", name: "Полуприцеп контейнеровоз рама", price: "296 800 000 сум", formula: "3-осная", load: "30,5", Объём: "x", img: "/images/45.png",
    Наличие_фирменного_сервиса: "8 аттестованных сервисов",
    Доступность_ЗЧ: "Самарканд",
    Финансирование_лизинг_рассрочка: "25% (74 200 000)",
    Эксплуатационные_свойтва: "1 год гарантии, Оси SAF, подъемная ось",
    Стоимость_владения_в_год: "10 млн", Obъем_кузова: "", Масса_снаряженного_полуприцепа: "5 300 кг", Масса_перевозимого_груза: "27 200 кг", Полная_масса_полуприцеpa: "32 500 кг"
  },
  {
    id: "47", category: "5", type_label: "konteyner", name: "Полуприцеп контейнеровоз низкорамный HIGH CUBE 3 осный", price: "352 800 000 сум", formula: "3-осная", load: "34", Объём: "x", img: "/images/46.png",
    Наличие_фирменного_сервиса: "8 аттестованных сервисов",
    Финансирование_лизинг_рассрочка: "25% (88 200 000)",
    Эксплуатационные_свойтва: "1 год гарантии, Оси SAF",
    Стоимость_владения_в_год: "10 млн", Obъем_кузова: "", Масса_снаряженного_полуприцеpa: "5 500 кг", Масса_перевозимого_груза: "27 000 кг", Полная_масса_полуприцеpa: "32 500 кг"
  },
  {
    id: "48", category: "5", type_label: "konteyner", name: "Полуприцеп контейнеровоз низкорамный HIGH CUBE 4 осный", price: "425 600 000 сум", formula: "4-осная", load: "33,5", Объём: "x", img: "/images/47.png",
    Наличие_фирменного_сервиса: "8 аттестованных сервисов",
    Финансирование_лизинг_рассрочка: "25% (106 400 000)",
    Эксплуатационные_свойтва: "1 год гарантии, Оси SAF, 4 o'qli",
    Стоимость_владения_в_год: "10 млн", Obъем_кузова: "", Масса_снаряженного_полуприцеpa: "6 050 кг", Масса_перевозимого_груза: "30 450 кг", Полная_масса_полуприцеpa: "36 500 кг"
  },
  {
    id: "49", category: "5", type_label: "traktor", name: "Тракторный прицеп 5 тн", price: "118 720 000 сум", formula: "2-осная", load: "5", Объём: "13,5", img: "/images/48.png",
    Наличие_фирменного_сервиса: "8 аттестованных сервисов",
    Доступность_ЗЧ: "Самарканд",
    Финансирование_лизинг_рассрочка: "25% (29 680 000)",
    Эксплуатационные_свойтва: "1 yil kafolat",
    Стоимость_владения_в_год: "x", Obъем_кузова: "4,9 / 13,5 м3", Масса_снаряженного_полуприцепа: "2 200 кг", Масса_перевозимого_груза: "5 000 кг", Полная_масса_полуприцеpa: "7 200 кг"
  },
  {
    id: "50", category: "5",
    type_label: "traktor",
    name: "Тракторный прицеп 8 тн",
    price: "127 680 000 сум",
    formula: "2-осная",
    load: "8",
    Объём: "14",
    img: "/images/49.png",
    Наличие_фирменного_сервиса: "8 аттестованных сервисов",
    Финансирование_лизинг_рассрочка: "x",
    Эксплуатационные_свойтва: "1 yil kafolat",
    Стоимость_владения_в_год: "25% (31 920 000)",
    Obъем_кузова: "3,6 / 7,5 / 14 м3",
    Масса_снаряженного_полуприцепа: "2 700 кг",
    Масса_перевозимого_груза: "8 000 кг",
    Полная_масса_полуприцеpa: "10 700 кг"
  }
];

// Tarjimalar obyekti
const translations = {
  ru: {
    load: "Нагрузка (тонн)",
    volume: "Объем (м³)",
    selectBtn: "Подобрать",
    bestMatch: "Лучший выбор",
    orderBtn: "Заказать",
    formula: "Формула",
    features: "Эксплуатационные свойства",
    service: "Фирменный сервис",
    finance: "Лизинг и рассрочка",
    yearlyCost: "Стоимость владения в год",
    bodyVol: "Объем кузова",
    unladenWeight: "Масса снаряженного прицепа",
    cargoWeight: "Масса перевозимого груза",
    totalWeight: "Полная масса",
    spareParts: "Запчасти",
    notAvailable: "Нет в наличии",
    categories: {
      all: "Все",
      samosval: "Самосвал",
      tent: "Тент",
      konteyner: "Контейнеровоз",
      traktor: "Трактор"
    }
  },
  uz: {
    load: "Yuklama (tonna)",
    volume: "Hajm (m³)",
    selectBtn: "Tanlash",
    bestMatch: "Eng yaxshi moslik",
    orderBtn: "Buyurtma berish",
    formula: "Formula",
    features: "Xususiyatlar",
    service: "Firmaning servisi",
    finance: "Lizing va muddatli to'lov",
    yearlyCost: "Yillik xarajat",
    bodyVol: "Kuzov hajmi",
    unladenWeight: "Prisepning og'irligi",
    cargoWeight: "Yuk og'irligi",
    totalWeight: "To'liq massa",
    spareParts: "Zaxira qismlar",
    notAvailable: "Mavjud emas",
    categories: {
      all: "Barchasi",
      samosval: "Samosval",
      tent: "Tentli",
      konteyner: "Konteyner",
      traktor: "Traktor"
    }
  }
};

const App = () => {
  const [lang, setLang] = useState('ru'); // Default til RU
  const [searchLoad, setSearchLoad] = useState('');
  const [searchVol, setSearchVol] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);

  const t = translations[lang];

  const parse = (val) => {
    if (!val || val === 'x') return 0;
    return parseFloat(val.toString().replace(',', '.'));
  };

  const filteredData = useMemo(() => {
    let items = [...TRAILERS_DATA];
    if (activeTab !== 'all') {
      items = items.filter(item => item.type_label === activeTab);
    }

    const uLoad = parse(searchLoad);
    const uVol = parse(searchVol);

    if (uLoad > 0 || uVol > 0) {
      items.sort((a, b) => {
        const diffA = (uLoad > 0 ? Math.abs(parse(a.load) - uLoad) : 0) +
          (uVol > 0 ? Math.abs(parse(a.Объём) - uVol) : 0);
        const diffB = (uLoad > 0 ? Math.abs(parse(b.load) - uLoad) : 0) +
          (uVol > 0 ? Math.abs(parse(b.Объём) - uVol) : 0);
        return diffA - diffB;
      });
      return items.slice(0, 4);
    }
    return items;
  }, [activeTab, searchLoad, searchVol]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B]">
      <header className="bg-white border-b px-6 py-4 sticky top-0 z-20 shadow-sm">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img src={logo} alt="" width={70} height={40} />
          </div>

          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setLang('ru')}
              className={`cursor-pointer px-3 py-1 text-xs font-bold rounded-lg transition-all ${lang === 'ru' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}
            >RU</button>
            <button
              onClick={() => setLang('uz')}
              className={`cursor-pointer px-3 py-1 text-xs font-bold rounded-lg transition-all ${lang === 'uz' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}
            >UZ</button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <div className="bg-white rounded-[32px] shadow-xl p-8 mb-10 border border-slate-100">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">{t.load}</label>
              <input
                type="number"
                className="w-full bg-slate-50 outline-none border rounded-2xl p-4 focus:ring-2 focus:ring-blue-500"
                value={searchLoad}
                onChange={(e) => setSearchLoad(e.target.value)}
                placeholder='тонн...'
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">{t.volume}</label>
              <input
                type="number"
                className="w-full bg-slate-50 outline-none border rounded-2xl p-4 focus:ring-2 focus:ring-blue-500"
                value={searchVol}
                onChange={(e) => setSearchVol(e.target.value)}
                placeholder='(м³)...'
              />
            </div>
            <div className="flex items-end">
              <button className="cursor-pointer w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-all flex justify-center gap-2">
                <Search size={20} /> {t.selectBtn}
              </button>
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {['all', 'samosval', 'tent', 'konteyner', 'traktor'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`cursor-pointer px-6 py-2 rounded-full text-xs font-bold transition-all border whitespace-nowrap ${activeTab === tab ? 'bg-blue-600 border-blue-600 text-white shadow-md' : 'bg-white text-slate-500 hover:border-slate-300'
                  }`}
              >
                {t.categories[tab].toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredData.map((item, index) => (
            <div key={item.id} onClick={() => setSelectedItem(item)} className="bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all cursor-pointer group flex flex-col md:flex-row">
              <div className="md:w-2/5 relative h-52 md:h-auto bg-slate-100">
                <img src={item.img} className="h-full object-contain group-hover:scale-110 transition-transform duration-500 mx-auto" alt="" width={200} />
                {(searchLoad || searchVol) && index === 0 && (
                  <div className="absolute top-4 left-4 bg-emerald-500 text-white text-[10px] font-black px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                    <CheckCircle size={12} /> {t.bestMatch}
                  </div>
                )}
              </div>
              <div className="p-6 md:w-3/5 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-slate-800 leading-tight mb-4">{item.name}</h3>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-slate-50 p-2 rounded-xl text-center border border-slate-100">
                      <p className="text-[9px] text-slate-400 font-bold uppercase">{t.load.split(' ')[0]}</p>
                      <p className="font-black text-slate-700 text-xs">{item.load} t</p>
                    </div>
                    <div className="bg-slate-50 p-2 rounded-xl text-center border border-slate-100">
                      <p className="text-[9px] text-slate-400 font-bold uppercase">{t.volume.split(' ')[0]}</p>
                      <p className="font-black text-slate-700 text-xs">{item.Объём} m³</p>
                    </div>
                    <div className="bg-slate-50 p-2 rounded-xl text-center border border-slate-100">
                      <p className="text-[9px] text-slate-400 font-bold uppercase">{t.formula}</p>
                      <p className="font-black text-slate-700 text-[10px] whitespace-nowrap">{item.formula}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 flex justify-between items-center pt-4 border-t border-slate-50">
                  <div className="text-blue-700 font-black text-lg">{item.price}</div>
                  <ChevronRight className="text-slate-300 group-hover:text-blue-600" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[20px] shadow-2xl relative">
            <button onClick={() => setSelectedItem(null)} className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full transition-colors z-10 cursor-pointer"><X size={24} /></button>
            <div className="h-64 bg-slate-100 flex items-center justify-center">
              <img src={selectedItem.img} className="max-h-full object-contain p-4" alt="" />
            </div>
            <div className="p-10">
              <h2 className="text-2xl font-bold mb-6 text-slate-800">{selectedItem.name}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <DetailItem label={t.formula} value={selectedItem.formula} notFound={t.notAvailable} />
                <DetailItem label={t.service} value={selectedItem.Наличие_фирменного_сервиса} notFound={t.notAvailable} />
                <DetailItem label={t.finance} value={selectedItem.Финансирование_лизинг_рассрочка} notFound={t.notAvailable} />
                <DetailItem label={t.features} value={selectedItem.Эксплуатационные_свойтва} notFound={t.notAvailable} />
                <DetailItem label={t.yearlyCost} value={selectedItem.Стоимость_владения_в_год} notFound={t.notAvailable} />
                <DetailItem label={t.bodyVol} value={selectedItem.Объем_кузова || selectedItem.Obъем_кузова} notFound={t.notAvailable} />
                <DetailItem label={t.unladenWeight} value={selectedItem.Масса_снаряженного_полуприцепа} notFound={t.notAvailable} />
                <DetailItem label={t.cargoWeight} value={selectedItem.Масса_перевозимого_груза} notFound={t.notAvailable} />
                <DetailItem label={t.totalWeight} value={selectedItem.Полная_масса_полуприцепа || selectedItem.Полная_масса_полуприцеpa} notFound={t.notAvailable} />
                <DetailItem label={t.spareParts} value={selectedItem.Доступность_ЗЧ} notFound={t.notAvailable} />
              </div>
              <button className="w-full mt-10 bg-blue-600 text-white font-bold py-4 rounded-2xl shadow-lg cursor-pointer hover:bg-blue-700 transition-colors">{t.orderBtn}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const DetailItem = ({ label, value, notFound }) => (
  <div className="border-b border-slate-50 pb-3">
    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
    <p className="text-slate-700 leading-snug font-medium">{value && value !== 'x' ? value : notFound}</p>
  </div>
);

export default App;