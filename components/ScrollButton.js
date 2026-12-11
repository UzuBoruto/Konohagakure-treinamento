const ScrollButton = {
  emits: ['click'],
  template: `
    <button type="button" class="btn-start" @click="$emit('click')">
      <svg class="btn-start__scroll" viewBox="0 0 340 84" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="scroll-wood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#8c4e32" />
            <stop offset="50%" stop-color="#6b3720" />
            <stop offset="100%" stop-color="#421f10" />
          </linearGradient>
          <linearGradient id="scroll-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f7d560" />
            <stop offset="55%" stop-color="#d9a426" />
            <stop offset="100%" stop-color="#9c6c10" />
          </linearGradient>
          <linearGradient id="scroll-sakura" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f285a7" />
            <stop offset="22%" stop-color="#df557f" />
            <stop offset="82%" stop-color="#b8325b" />
            <stop offset="100%" stop-color="#7c1d3b" />
          </linearGradient>
          <linearGradient id="scroll-paper" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fffaf0" />
            <stop offset="80%" stop-color="#f5ead0" />
            <stop offset="100%" stop-color="#e3d2ae" />
          </linearGradient>
        </defs>
        <rect x="6" y="25" width="20" height="34" rx="5" fill="url(#scroll-wood)" stroke="#1a1114" stroke-width="3" />
        <rect x="314" y="25" width="20" height="34" rx="5" fill="url(#scroll-wood)" stroke="#1a1114" stroke-width="3" />
        <rect x="24" y="10" width="292" height="64" rx="14" fill="url(#scroll-sakura)" stroke="#1a1114" stroke-width="3.5" />
        <rect x="26" y="12" width="24" height="60" rx="8" fill="url(#scroll-gold)" stroke="#1a1114" stroke-width="2.5" />
        <rect x="290" y="12" width="24" height="60" rx="8" fill="url(#scroll-gold)" stroke="#1a1114" stroke-width="2.5" />
        <circle cx="38" cy="24" r="2.2" fill="#5e3d06" />
        <circle cx="38" cy="42" r="2.2" fill="#5e3d06" />
        <circle cx="38" cy="60" r="2.2" fill="#5e3d06" />
        <circle cx="302" cy="24" r="2.2" fill="#5e3d06" />
        <circle cx="302" cy="42" r="2.2" fill="#5e3d06" />
        <circle cx="302" cy="60" r="2.2" fill="#5e3d06" />
        <rect x="56" y="18" width="228" height="48" rx="6" fill="url(#scroll-paper)" stroke="#1a1114" stroke-width="2.5" />
      </svg>
      <span class="btn-start__label"><slot /></span>
    </button>
  `,
};

