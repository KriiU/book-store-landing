import React from 'react';

const AnimatedBooks: React.FC = () => {
  return (
    <div className="animated-books-container" style={{
      width: '100%',
      maxWidth: '500px',
      margin: '0 auto',
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <svg
        viewBox="0 0 500 350"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: '100%',
        }}
      >
        {/* Определения для анимаций */}
        <defs>
          {/* Изумрудные градиенты */}
          <linearGradient id="bookGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1A472A" />
            <stop offset="50%" stopColor="#2D5016" />
            <stop offset="100%" stopColor="#0D2818" />
          </linearGradient>
          <linearGradient id="bookGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0D2818" />
            <stop offset="50%" stopColor="#1C3D1C" />
            <stop offset="100%" stopColor="#1A472A" />
          </linearGradient>
          <linearGradient id="bookGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2F5233" />
            <stop offset="50%" stopColor="#1A472A" />
            <stop offset="100%" stopColor="#4A6B4E" />
          </linearGradient>
          
          {/* Серебряные градиенты */}
          <linearGradient id="silverGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C0C0C0" />
            <stop offset="50%" stopColor="#E5E5E5" />
            <stop offset="100%" stopColor="#AAAAAA" />
          </linearGradient>
          
          {/* Тень для книг */}
          <filter id="shadow">
            <feGaussianBlur in="SourceAlpha" stdDeviation="4" />
            <feOffset dx="3" dy="3" result="offsetblur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.4" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          
          {/* Свечение для книг */}
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Книга 1 (слева) - открывается и закрывается */}
        <g id="book1" filter="url(#shadow)" transform-origin="90 180">
          {/* Обложка книги */}
          <rect
            x="50"
            y="120"
            width="80"
            height="120"
            rx="5"
            fill="url(#bookGradient1)"
            opacity="0.95"
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              values="0 90 180; 5 90 180; 0 90 180"
              dur="4s"
              repeatCount="indefinite"
              begin="0s"
            />
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0,0; 0,-15; 0,0"
              dur="4s"
              repeatCount="indefinite"
              begin="0s"
              additive="sum"
            />
          </rect>
          
          {/* Страницы книги */}
          <rect
            x="52"
            y="122"
            width="76"
            height="116"
            rx="3"
            fill="#FFFFFF"
            opacity="0.9"
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              values="0 90 180; 5 90 180; 0 90 180"
              dur="4s"
              repeatCount="indefinite"
              begin="0s"
            />
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0,0; 0,-15; 0,0"
              dur="4s"
              repeatCount="indefinite"
              begin="0s"
              additive="sum"
            />
          </rect>

          {/* Перелистывающаяся страница */}
          <path
            d="M 52 122 Q 80 140 52 158 L 52 122 Z"
            fill="url(#silverGradient)"
            opacity="0.7"
            transform-origin="52 140"
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              values="0 52 140; 180 52 140; 0 52 140"
              dur="6s"
              repeatCount="indefinite"
              begin="0s"
            />
          </path>

          {/* Линии на страницах */}
          {[0, 1, 2, 3, 4].map((i) => (
            <line
              key={i}
              x1="60"
              y1={130 + i * 20}
              x2="120"
              y2={130 + i * 20}
              stroke="#1A472A"
              strokeWidth="1"
              opacity="0.2"
            >
              <animateTransform
                attributeName="transform"
                type="rotate"
                values="0 90 180; 5 90 180; 0 90 180"
                dur="4s"
                repeatCount="indefinite"
                begin="0s"
              />
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0,0; 0,-15; 0,0"
                dur="4s"
                repeatCount="indefinite"
                begin="0s"
                additive="sum"
              />
            </line>
          ))}
        </g>

        {/* Книга 2 (центр) - главная, с эффектом свечения */}
        <g id="book2" filter="url(#glow)" transform-origin="200 170">
          <rect
            x="160"
            y="100"
            width="80"
            height="140"
            rx="5"
            fill="url(#bookGradient2)"
            opacity="0.95"
          >
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0,0; 0,-20; 0,0"
              dur="3.5s"
              repeatCount="indefinite"
              begin="0.5s"
            />
            <animateTransform
              attributeName="transform"
              type="rotate"
              values="0 200 170; -3 200 170; 3 200 170; 0 200 170"
              dur="5s"
              repeatCount="indefinite"
              begin="0s"
              additive="sum"
            />
            <animate
              attributeName="opacity"
              values="0.95; 1; 0.95"
              dur="3s"
              repeatCount="indefinite"
            />
          </rect>
          
          <rect
            x="162"
            y="102"
            width="76"
            height="136"
            rx="3"
            fill="#FFFFFF"
            opacity="0.9"
          >
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0,0; 0,-20; 0,0"
              dur="3.5s"
              repeatCount="indefinite"
              begin="0.5s"
            />
            <animateTransform
              attributeName="transform"
              type="rotate"
              values="0 200 170; -3 200 170; 3 200 170; 0 200 170"
              dur="5s"
              repeatCount="indefinite"
              begin="0s"
              additive="sum"
            />
          </rect>

          {/* Перелистывающиеся страницы */}
          <path
            d="M 162 102 Q 190 120 162 138 L 162 102 Z"
            fill="url(#silverGradient)"
            opacity="0.8"
            transform-origin="162 120"
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              values="0 162 120; 180 162 120; 360 162 120"
              dur="5s"
              repeatCount="indefinite"
              begin="0.5s"
            />
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0,0; 0,-20; 0,0"
              dur="3.5s"
              repeatCount="indefinite"
              begin="0.5s"
              additive="sum"
            />
          </path>

          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line
              key={i}
              x1="170"
              y1={110 + i * 20}
              x2="230"
              y2={110 + i * 20}
              stroke="#0D2818"
              strokeWidth="1"
              opacity="0.2"
            >
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0,0; 0,-20; 0,0"
                dur="3.5s"
                repeatCount="indefinite"
                begin="0.5s"
              />
              <animateTransform
                attributeName="transform"
                type="rotate"
                values="0 200 170; -3 200 170; 3 200 170; 0 200 170"
                dur="5s"
                repeatCount="indefinite"
                begin="0s"
                additive="sum"
              />
            </line>
          ))}
        </g>

        {/* Книга 3 (справа) - с эффектом наклона */}
        <g id="book3" filter="url(#shadow)" transform-origin="310 175">
          <rect
            x="270"
            y="110"
            width="80"
            height="130"
            rx="5"
            fill="url(#bookGradient3)"
            opacity="0.95"
          >
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0,0; 0,-18; 0,0"
              dur="4s"
              repeatCount="indefinite"
              begin="1s"
            />
            <animateTransform
              attributeName="transform"
              type="rotate"
              values="0 310 175; -5 310 175; 0 310 175"
              dur="4.5s"
              repeatCount="indefinite"
              begin="0.8s"
              additive="sum"
            />
          </rect>
          
          <rect
            x="272"
            y="112"
            width="76"
            height="126"
            rx="3"
            fill="#FFFFFF"
            opacity="0.9"
          >
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0,0; 0,-18; 0,0"
              dur="4s"
              repeatCount="indefinite"
              begin="1s"
            />
            <animateTransform
              attributeName="transform"
              type="rotate"
              values="0 310 175; -5 310 175; 0 310 175"
              dur="4.5s"
              repeatCount="indefinite"
              begin="0.8s"
              additive="sum"
            />
          </rect>

          {/* Перелистывающаяся страница */}
          <path
            d="M 272 112 Q 300 130 272 148 L 272 112 Z"
            fill="url(#silverGradient)"
            opacity="0.7"
            transform-origin="272 130"
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              values="0 272 130; 180 272 130; 0 272 130"
              dur="7s"
              repeatCount="indefinite"
              begin="1.5s"
            />
          </path>

          {[0, 1, 2, 3, 4].map((i) => (
            <line
              key={i}
              x1="280"
              y1={120 + i * 22}
              x2="340"
              y2={120 + i * 22}
              stroke="#2F5233"
              strokeWidth="1"
              opacity="0.2"
            >
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0,0; 0,-18; 0,0"
                dur="4s"
                repeatCount="indefinite"
                begin="1s"
              />
              <animateTransform
                attributeName="transform"
                type="rotate"
                values="0 310 175; -5 310 175; 0 310 175"
                dur="4.5s"
                repeatCount="indefinite"
                begin="0.8s"
                additive="sum"
              />
            </line>
          ))}
        </g>

        {/* Парящие магические частицы (серебряные звездочки) */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <g key={i} opacity="0.7">
            <circle
              cx={70 + i * 60}
              cy={40 + Math.sin(i) * 15}
              r="4"
              fill="url(#silverGradient)"
              filter="url(#glow)"
            >
              <animate
                attributeName="opacity"
                values="0.3; 1; 0.5; 0.3"
                dur={`${2.5 + i * 0.4}s`}
                repeatCount="indefinite"
                begin={`${i * 0.3}s`}
              />
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0,0; 0,-30; 10,-20; 0,0"
                dur={`${4 + i * 0.6}s`}
                repeatCount="indefinite"
                begin={`${i * 0.2}s`}
              />
              <animateTransform
                attributeName="transform"
                type="scale"
                values="1; 1.5; 0.8; 1"
                dur={`${3 + i * 0.5}s`}
                repeatCount="indefinite"
                begin={`${i * 0.25}s`}
                additive="sum"
              />
            </circle>
          </g>
        ))}

        {/* Летящие буквы/символы */}
        <g opacity="0.5">
          <text
            x="100"
            y="60"
            fontSize="20"
            fill="url(#silverGradient)"
            fontFamily="serif"
            fontWeight="bold"
          >
            <animate
              attributeName="opacity"
              values="0.2; 0.8; 0.2"
              dur="3s"
              repeatCount="indefinite"
            />
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0,0; 20,-15; 0,0"
              dur="4s"
              repeatCount="indefinite"
            />
            A
          </text>
          <text
            x="380"
            y="70"
            fontSize="18"
            fill="url(#silverGradient)"
            fontFamily="serif"
            fontWeight="bold"
          >
            <animate
              attributeName="opacity"
              values="0.2; 0.7; 0.2"
              dur="3.5s"
              repeatCount="indefinite"
              begin="0.5s"
            />
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0,0; -15,-20; 0,0"
              dur="4.5s"
              repeatCount="indefinite"
              begin="0.5s"
            />
            Z
          </text>
        </g>

        {/* Декоративные линии - магические лучи */}
        <g opacity="0.3">
          <path
            d="M 200 50 Q 220 80 200 110"
            stroke="url(#silverGradient)"
            strokeWidth="2"
            fill="none"
            strokeDasharray="5,5"
          >
            <animate
              attributeName="opacity"
              values="0.1; 0.5; 0.1"
              dur="2.5s"
              repeatCount="indefinite"
            />
            <animateTransform
              attributeName="transform"
              type="rotate"
              values="0 200 80; 15 200 80; -15 200 80; 0 200 80"
              dur="6s"
              repeatCount="indefinite"
            />
          </path>
          <path
            d="M 300 60 Q 280 90 300 120"
            stroke="url(#silverGradient)"
            strokeWidth="2"
            fill="none"
            strokeDasharray="5,5"
          >
            <animate
              attributeName="opacity"
              values="0.1; 0.4; 0.1"
              dur="3s"
              repeatCount="indefinite"
              begin="1s"
            />
            <animateTransform
              attributeName="transform"
              type="rotate"
              values="0 300 90; -12 300 90; 12 300 90; 0 300 90"
              dur="5.5s"
              repeatCount="indefinite"
              begin="1s"
            />
          </path>
        </g>

        {/* Вращающиеся декоративные элементы вокруг книг */}
        <g opacity="0.4">
          <circle
            cx="200"
            cy="170"
            r="100"
            fill="none"
            stroke="url(#silverGradient)"
            strokeWidth="1"
            strokeDasharray="3,10"
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              values="0 200 170; 360 200 170"
              dur="20s"
              repeatCount="indefinite"
            />
          </circle>
        </g>
      </svg>
    </div>
  );
};

export default AnimatedBooks;
