import type { Category, Product, PaginatedResponse } from '../types';

export const mockCategories: Category[] = [
  {
    uuid: "cat-1",
    name: "Упаковочные материалы",
    slug: "upakovochnye-materialy",
    description: "Широкий ассортимент упаковочных материалов для различных нужд",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
    children: [
      {
        uuid: "cat-1-1",
        name: "Пленка упаковочная",
        slug: "plenka-upakovochnaya",
        description: "Различные виды упаковочной пленки",
        created_at: "2024-01-01T00:00:00Z",
        updated_at: "2024-01-01T00:00:00Z",
      },
      {
        uuid: "cat-1-2",
        name: "Пакеты",
        slug: "pakety",
        description: "Пакеты различных размеров и материалов",
        created_at: "2024-01-01T00:00:00Z",
        updated_at: "2024-01-01T00:00:00Z",
      }
    ]
  },
  {
    uuid: "cat-2",
    name: "Клейкая лента",
    slug: "kleykaya-lenta",
    description: "Профессиональная клейкая лента для упаковки и монтажа",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
    children: [
      {
        uuid: "cat-2-1",
        name: "Скотч упаковочный",
        slug: "skotch-upakovochnyy",
        description: "Прозрачный и цветной упаковочный скотч",
        created_at: "2024-01-01T00:00:00Z",
        updated_at: "2024-01-01T00:00:00Z",
      }
    ]
  },
  {
    uuid: "cat-3",
    name: "Стрейч-пленка",
    slug: "streych-plenka",
    description: "Стрейч-пленка для палетирования и упаковки",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    uuid: "cat-4",
    name: "Гофрокартон",
    slug: "gofrokarton",
    description: "Листы гофрокартона и готовые коробки",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  }
];

export const mockProducts: Product[] = [
  {
    uuid: "prod-1",
    name: "Пленка упаковочная прозрачная 500мм x 300м",
    sku: "FILM-500-300",
    description: "Высококачественная упаковочная пленка для защиты товаров",
    slug: "plenka-upakovochnaya-prozrachnaya-500mm-300m",
    thickness: 20,
    width: 500,
    weight: 2.5,
    image: "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=400&h=300&fit=crop",
    category_uuid: "cat-1-1",
    offers: [
      {
        uuid: "offer-1-1",
        name: "Пленка упаковочная - за рулон",
        base_unit_name_full: "Рулон",
        base_unit_international_abbr: "рул.",
        article: "FILM-500-300-ROLL",
        barcode: "4607123456789",
        price_type_name: "Розничная",
        price_value: 1250.00,
        price_currency: "RUB",
        quantity: 15
      },
      {
        uuid: "offer-1-2",
        name: "Пленка упаковочная - оптовая цена",
        base_unit_name_full: "Рулон",
        base_unit_international_abbr: "рул.",
        article: "FILM-500-300-BULK",
        barcode: "4607123456790",
        price_type_name: "Оптовая",
        price_value: 1100.00,
        price_currency: "RUB",
        quantity: 50
      }
    ],
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  },
  {
    uuid: "prod-2",
    name: "Скотч упаковочный прозрачный 48мм x 66м",
    sku: "TAPE-48-66",
    description: "Надежный упаковочный скотч для закрепления коробок",
    slug: "skotch-upakovochnyy-prozrachnyy-48mm-66m",
    width: 48,
    weight: 0.15,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    category_uuid: "cat-2-1",
    offers: [
      {
        uuid: "offer-2-1",
        name: "Скотч упаковочный - поштучно",
        base_unit_name_full: "Штука",
        base_unit_international_abbr: "шт.",
        article: "TAPE-48-66-PC",
        barcode: "4607123456791",
        price_type_name: "Розничная",
        price_value: 95.00,
        price_currency: "RUB",
        quantity: 120
      }
    ],
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  },
  {
    uuid: "prod-3",
    name: "Стрейч-пленка для ручной упаковки 500мм x 300м",
    sku: "STRETCH-500-300",
    description: "Эластичная стрейч-пленка для надежной фиксации грузов",
    slug: "streych-plenka-ruchnaya-500mm-300m",
    thickness: 23,
    width: 500,
    weight: 2.8,
    image: "https://images.unsplash.com/photo-1566489817892-44c077f6b01e?w=400&h=300&fit=crop",
    category_uuid: "cat-3",
    offers: [
      {
        uuid: "offer-3-1",
        name: "Стрейч-пленка - за рулон",
        base_unit_name_full: "Рулон",
        base_unit_international_abbr: "рул.",
        article: "STRETCH-500-300-ROLL",
        barcode: "4607123456792",
        price_type_name: "Розничная",
        price_value: 890.00,
        price_currency: "RUB",
        quantity: 25
      }
    ],
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  },
  {
    uuid: "prod-4",
    name: "Коробка гофрокартон 600x400x400мм",
    sku: "BOX-600-400-400",
    description: "Прочная коробка из трехслойного гофрокартона",
    slug: "korobka-gofrokarton-600x400x400mm",
    width: 600,
    height: 400,
    weight: 0.45,
    image: "https://images.unsplash.com/photo-1565728744382-61acdc7c6a44?w=400&h=300&fit=crop",
    category_uuid: "cat-4",
    offers: [
      {
        uuid: "offer-4-1",
        name: "Коробка - поштучно",
        base_unit_name_full: "Штука",
        base_unit_international_abbr: "шт.",
        article: "BOX-600-400-400-PC",
        barcode: "4607123456793",
        price_type_name: "Розничная",
        price_value: 125.00,
        price_currency: "RUB",
        quantity: 200
      },
      {
        uuid: "offer-4-2",
        name: "Коробка - упаковка 25шт",
        base_unit_name_full: "Упаковка",
        base_unit_international_abbr: "упак.",
        article: "BOX-600-400-400-PACK",
        barcode: "4607123456794",
        price_type_name: "Оптовая",
        price_value: 2800.00,
        price_currency: "RUB",
        quantity: 10
      }
    ],
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  },
  {
    uuid: "prod-5",
    name: "Пакет фасовочный ПНД 25x35см",
    sku: "BAG-PND-25-35",
    description: "Прочные пакеты из полиэтилена низкого давления",
    slug: "paket-fasovochnyy-pnd-25x35cm",
    width: 250,
    height: 350,
    weight: 0.008,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop",
    category_uuid: "cat-1-2",
    offers: [
      {
        uuid: "offer-5-1",
        name: "Пакеты - упаковка 1000шт",
        base_unit_name_full: "Упаковка",
        base_unit_international_abbr: "упак.",
        article: "BAG-PND-25-35-1000",
        barcode: "4607123456795",
        price_type_name: "Розничная",
        price_value: 450.00,
        price_currency: "RUB",
        quantity: 35
      }
    ],
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  },
  {
    uuid: "prod-6",
    name: "Скотч двусторонний 19мм x 10м",
    sku: "TAPE-DOUBLE-19-10",
    description: "Двусторонний скотч на вспененной основе",
    slug: "skotch-dvustoronniy-19mm-10m",
    width: 19,
    weight: 0.05,
    image: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=300&fit=crop",
    category_uuid: "cat-2-1",
    offers: [
      {
        uuid: "offer-6-1",
        name: "Скотч двусторонний - поштучно",
        base_unit_name_full: "Штука",
        base_unit_international_abbr: "шт.",
        article: "TAPE-DOUBLE-19-10-PC",
        barcode: "4607123456796",
        price_type_name: "Розничная",
        price_value: 185.00,
        price_currency: "RUB",
        quantity: 65
      }
    ],
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  },
  {
    uuid: "prod-7",
    name: "Клейкая лента малярная 25мм x 50м",
    sku: "TAPE-MASK-25-50",
    description: "Малярная лента для защиты поверхностей при покраске",
    slug: "kleykaya-lenta-malyarnaya-25mm-50m",
    width: 25,
    weight: 0.08,
    image: "https://images.unsplash.com/photo-1609205270550-96de8e86bb68?w=400&h=300&fit=crop",
    category_uuid: "cat-2-1",
    offers: [
      {
        uuid: "offer-7-1",
        name: "Малярная лента - поштучно",
        base_unit_name_full: "Штука",
        base_unit_international_abbr: "шт.",
        article: "TAPE-MASK-25-50-PC",
        barcode: "4607123456797",
        price_type_name: "Розничная",
        price_value: 125.00,
        price_currency: "RUB",
        quantity: 80
      }
    ],
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  },
  {
    uuid: "prod-8",
    name: "Изолента ПВХ черная 15мм x 20м",
    sku: "TAPE-ISOLANT-15-20",
    description: "Изоляционная лента из ПВХ для электромонтажных работ",
    slug: "izolenta-pvh-chernaya-15mm-20m",
    width: 15,
    weight: 0.04,
    image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=400&h=300&fit=crop",
    category_uuid: "cat-2-1",
    offers: [
      {
        uuid: "offer-8-1",
        name: "Изолента - поштучно",
        base_unit_name_full: "Штука",
        base_unit_international_abbr: "шт.",
        article: "TAPE-ISOLANT-15-20-PC",
        barcode: "4607123456798",
        price_type_name: "Розничная",
        price_value: 45.00,
        price_currency: "RUB",
        quantity: 150
      }
    ],
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  },
  {
    uuid: "prod-9",
    name: "Пакет полиэтиленовый 30x40см",
    sku: "BAG-PE-30-40",
    description: "Прочные полиэтиленовые пакеты для упаковки товаров",
    slug: "paket-polietilenovyy-30x40cm",
    width: 30,
    weight: 0.01,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop",
    category_uuid: "cat-1-2",
    offers: [
      {
        uuid: "offer-9-1",
        name: "Пакеты - упаковка 100шт",
        base_unit_name_full: "Упаковка",
        base_unit_international_abbr: "упак.",
        article: "BAG-PE-30-40-100",
        barcode: "4607123456799",
        price_type_name: "Розничная",
        price_value: 250.00,
        price_currency: "RUB",
        quantity: 45
      }
    ],
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  },
  {
    uuid: "prod-10",
    name: "Пакет с ручками 25x45см",
    sku: "BAG-HANDLE-25-45",
    description: "Удобные пакеты с ручками для покупок",
    slug: "paket-s-ruchkami-25x45cm",
    width: 25,
    weight: 0.015,
    image: "https://images.unsplash.com/photo-1586149954580-a98515d71b37?w=400&h=300&fit=crop",
    category_uuid: "cat-1-2",
    offers: [
      {
        uuid: "offer-10-1",
        name: "Пакеты с ручками - упаковка 50шт",
        base_unit_name_full: "Упаковка",
        base_unit_international_abbr: "упак.",
        article: "BAG-HANDLE-25-45-50",
        barcode: "4607123456800",
        price_type_name: "Розничная",
        price_value: 180.00,
        price_currency: "RUB",
        quantity: 30
      }
    ],
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  }
];

export const createMockPaginatedResponse = <T>(data: T[], page = 1, perPage = 12): PaginatedResponse<T> => {
  const startIndex = (page - 1) * perPage;
  const endIndex = startIndex + perPage;
  const paginatedData = data.slice(startIndex, endIndex);

  return {
    data: paginatedData,
    meta: {
      current_page: page,
      last_page: Math.ceil(data.length / perPage),
      per_page: perPage,
      total: data.length,
      from: startIndex + 1,
      to: Math.min(endIndex, data.length)
    },
    links: {
      first: page > 1 ? "/?page=1" : undefined,
      last: page < Math.ceil(data.length / perPage) ? `/?page=${Math.ceil(data.length / perPage)}` : undefined,
      prev: page > 1 ? `/?page=${page - 1}` : undefined,
      next: page < Math.ceil(data.length / perPage) ? `/?page=${page + 1}` : undefined
    }
  };
};