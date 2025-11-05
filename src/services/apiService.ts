export interface ApiProduct {
  id: string;
  name: string;
  productimage: string;
  desc: string;
  price: string;
  createdAt: string;
}

// Дефолтные значения для товаров
const DEFAULT_PRODUCT: Partial<ApiProduct> = {
  name: 'Книга без названия',
  productimage: 'https://via.placeholder.com/300x390?text=Book+Cover',
  desc: 'Описание книги отсутствует. Это увлекательное произведение, которое обязательно стоит прочитать.',
  price: '0',
  createdAt: new Date().toISOString(),
};

class ApiService {
  private readonly baseUrl = 'https://6900d33bff8d792314bba751.mockapi.io/api';

  // Функция для нормализации данных продукта с дефолтными значениями
  private normalizeProduct(product: Partial<ApiProduct>, index: number): ApiProduct {
    return {
      id: product.id || `default-${index}`,
      name: product.name || DEFAULT_PRODUCT.name || 'Книга без названия',
      productimage: product.productimage || DEFAULT_PRODUCT.productimage || 'https://via.placeholder.com/300x390?text=Book+Cover',
      desc: product.desc || DEFAULT_PRODUCT.desc || 'Описание книги отсутствует. Это увлекательное произведение, которое обязательно стоит прочитать.',
      price: product.price || DEFAULT_PRODUCT.price || '0',
      createdAt: product.createdAt || DEFAULT_PRODUCT.createdAt || new Date().toISOString(),
    };
  }

  // Функция для конвертации цены из строки в число с дефолтным значением
  parsePrice(priceString: string | undefined | null): number {
    if (!priceString) return 0;
    const parsed = parseFloat(priceString);
    return isNaN(parsed) ? 0 : Math.max(0, parsed);
  }

  // Получение всех товаров с обработкой дефолтных значений
  async getProducts(): Promise<ApiProduct[]> {
    try {
      console.log('🔄 Загружаем товары из API...');
      
      const response = await fetch(`${this.baseUrl}/products`);
      
      if (!response.ok) {
        // Если API недоступен, возвращаем дефолтные данные
        console.warn('⚠️ API недоступен, используем дефолтные данные');
        return this.getDefaultProducts();
      }
      
      const data: ApiProduct[] = await response.json();
      
      // Если массив пустой, возвращаем дефолтные данные
      if (!Array.isArray(data) || data.length === 0) {
        console.warn('⚠️ API вернул пустой массив, используем дефолтные данные');
        return this.getDefaultProducts();
      }
      
      // Нормализуем каждый продукт
      const normalizedData = data.map((product, index) => 
        this.normalizeProduct(product, index)
      );
      
      console.log(`✅ Загружено ${normalizedData.length} товаров из API`);
      
      return normalizedData;
    } catch (error) {
      console.error('❌ Ошибка загрузки товаров:', error);
      // При ошибке возвращаем дефолтные данные вместо исключения
      console.warn('⚠️ Используем дефолтные данные из-за ошибки');
      return this.getDefaultProducts();
    }
  }

  // Получение дефолтных товаров для fallback
  private getDefaultProducts(): ApiProduct[] {
    return [
      {
        id: 'default-1',
        name: 'Мастер и Маргарита',
        productimage: 'https://via.placeholder.com/300x390/8B4513/FFFFFF?text=Master+and+Margarita',
        desc: 'Легендарный роман Михаила Булгакова о вечной любви, дьяволе и человеческой природе. Классика русской литературы.',
        price: '899',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'default-2',
        name: 'Война и мир',
        productimage: 'https://via.placeholder.com/300x390/2C1810/FFFFFF?text=War+and+Peace',
        desc: 'Эпическое произведение Льва Толстого о жизни русского общества во времена наполеоновских войн.',
        price: '1299',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'default-3',
        name: 'Преступление и наказание',
        productimage: 'https://via.placeholder.com/300x390/5D4E37/FFFFFF?text=Crime+and+Punishment',
        desc: 'Философский роман Фёдора Достоевского о студенте Родионе Раскольникове и его моральных терзаниях.',
        price: '749',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'default-4',
        name: 'Анна Каренина',
        productimage: 'https://via.placeholder.com/300x390/8B7355/FFFFFF?text=Anna+Karenina',
        desc: 'Трагическая история любви и предательства в романе Льва Толстого. Один из величайших романов мировой литературы.',
        price: '999',
        createdAt: new Date().toISOString(),
      },
    ];
  }
}

export const apiService = new ApiService();