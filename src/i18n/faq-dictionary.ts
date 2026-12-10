import type { Lang } from './utils';

export interface FaqItem {
  q: string;
  a: string;
}

export const defaultFaqByLang: Record<Lang, FaqItem[]> = {
  en: [
    {
      q: 'How does the {title} work?',
      a: 'The {title} combines your inputs with standard crypto formulas and outputs a practical result instantly. It is designed for fast planning and is updated live as you change values.',
    },
    {
      q: 'How accurate are the results?',
      a: 'Results are mathematically accurate based on your inputs and available market data. Live prices, fees, slippage, tax treatment, and execution conditions can change final real-world outcomes.',
    },
    {
      q: 'Can beginners use this calculator?',
      a: 'Yes. The interface is built for both beginners and advanced users, with clear labels, defaults, and practical interpretation guidance below the calculator.',
    },
    {
      q: 'Does this tool store my data?',
      a: 'No personal account is required. The calculator runs in your browser and is designed for privacy-first usage.',
    },
    {
      q: 'Can I use this for real trades or investing decisions?',
      a: 'Use it as a decision-support tool, not as guaranteed advice. Always validate risk, fees, and strategy assumptions before committing capital.',
    },
    {
      q: 'Which related calculators should I use next?',
      a: 'After using {title}, compare outcomes with Profit, ROI, Position Size, Tax, and Break-Even calculators to validate your full scenario end-to-end.',
    },
  ],
  ru: [
    {
      q: 'Как работает {title}?',
      a: '{title} объединяет ваши вводные данные со стандартными крипто-формулами и мгновенно выдает практический результат. Инструмент создан для быстрого планирования и обновляется в реальном времени при изменении значений.',
    },
    {
      q: 'Насколько точны результаты?',
      a: 'Результаты математически точны на основе ваших данных и рынка. Однако реальные цены, комиссии, проскальзывание (слиппидж) и налоги могут изменить итоговый результат в реальной сделке.',
    },
    {
      q: 'Могут ли новички использовать этот калькулятор?',
      a: 'Да. Интерфейс разработан как для новичков, так и для опытных пользователей, с понятными метками, значениями по умолчанию и практическим руководством под калькулятором.',
    },
    {
      q: 'Сохраняет ли этот инструмент мои данные?',
      a: 'Личный аккаунт не требуется. Калькулятор работает локально в вашем браузере и спроектирован с акцентом на приватность.',
    },
    {
      q: 'Могу ли я использовать это для реальных торговых или инвестиционных решений?',
      a: 'Используйте его как инструмент поддержки принятия решений, а не как финансовый совет. Всегда проверяйте риски, комиссии и допущения вашей стратегии перед входом в сделку.',
    },
    {
      q: 'Какие связанные калькуляторы мне стоит использовать после этого?',
      a: 'После использования {title}, сравните результаты с калькуляторами прибыли, ROI, размера позиции, налогов и безубыточности, чтобы проверить весь ваш сценарий от начала до конца.',
    },
  ],
};
