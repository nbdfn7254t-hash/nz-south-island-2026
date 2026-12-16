// 5 Custom SVG Penguin Family Avatars (Zero real names — privacy-safe & super cute!)
export const FAMILY_MEMBERS = [
  {
    id: 'dad',
    name: 'パパペンギン',
    shortName: 'パパ',
    tagline: 'サングラス＆カメラの頼れるドライバー',
    accent: '#1E3A5F',
    tint: '#EBF2FA',
    badgeEmoji: '🕶️'
  },
  {
    id: 'mom',
    name: 'ママペンギン',
    shortName: 'ママ',
    tagline: '帽子＆フラットホワイトの旅プランナー',
    accent: '#0E7C86',
    tint: '#E6F5F6',
    badgeEmoji: '👒'
  },
  {
    id: 'elder_sis',
    name: '姉ペンギン',
    shortName: '姉',
    tagline: '雪の結晶モチーフのクールビューティー',
    accent: '#3B7EA1',
    tint: '#EAF4FB',
    badgeEmoji: '❄️'
  },
  {
    id: 'younger_sis',
    name: '妹ペンギン',
    shortName: '妹',
    tagline: '桜モチーフの華やかトラベラー',
    accent: '#C95D7E',
    tint: '#FDF0F4',
    badgeEmoji: '🌸'
  },
  {
    id: 'younger_bro',
    name: '弟ペンギン',
    shortName: '弟',
    tagline: '双眼鏡＆キラキラ目の好奇心探検家',
    accent: '#2B7A57',
    tint: '#E9F6EF',
    badgeEmoji: '🔍'
  }
];

export function getMember(id) {
  return FAMILY_MEMBERS.find(m => m.id === id) || FAMILY_MEMBERS[0];
}

export function renderPenguinSVG(memberId, size = 48, extraClass = '') {
  const cls = extraClass ? ` class="penguin-svg ${extraClass}"` : ' class="penguin-svg"';
  const commonBase = (bg, bodyColor, wingColor, cheekColor = '#F4A5AE') => `
    <circle cx="50" cy="50" r="47" fill="${bg}" stroke="rgba(24,58,44,0.10)" stroke-width="2"/>
    <!-- Feet -->
    <ellipse cx="38" cy="87" rx="8" ry="4.5" fill="#E8913A"/>
    <ellipse cx="62" cy="87" rx="8" ry="4.5" fill="#E8913A"/>
    <!-- Body -->
    <ellipse cx="50" cy="60" rx="28" ry="29" fill="${bodyColor}"/>
    <!-- Belly -->
    <ellipse cx="50" cy="64" rx="19" ry="22" fill="#FFFFFF"/>
    <!-- Left & Right Wings -->
    <path d="M23 52 C15 62, 18 75, 27 74 C27 66, 26 58, 25 52 Z" fill="${wingColor}"/>
    <path d="M77 52 C85 62, 82 75, 73 74 C73 66, 74 58, 75 52 Z" fill="${wingColor}"/>
    <!-- Head -->
    <circle cx="50" cy="40" r="22" fill="${bodyColor}"/>
    <!-- Face Heart Mask -->
    <path d="M34 42 C34 31, 45 30, 50 37 C55 30, 66 31, 66 42 C66 53, 57 57, 50 57 C43 57, 34 53, 34 42 Z" fill="#FFFFFF"/>
    <!-- Blush Cheeks -->
    <ellipse cx="37" cy="46.5" rx="3.8" ry="2.2" fill="${cheekColor}" opacity="0.65"/>
    <ellipse cx="63" cy="46.5" rx="3.8" ry="2.2" fill="${cheekColor}" opacity="0.65"/>
    <!-- Beak -->
    <path d="M45 45 L55 45 L50 51.5 Z" fill="#F29F3D" stroke="#D97E1F" stroke-width="0.8" stroke-linejoin="round"/>
  `;

  let inner = '';
  switch (memberId) {
    case 'dad':
      inner = `
        ${commonBase('#E6EEF7', '#1E324A', '#16263A', '#EE9E9E')}
        <!-- Cool Sunglasses -->
        <rect x="33" y="36.5" width="14.5" height="8.5" rx="3.2" fill="#111827" stroke="#CBD5E1" stroke-width="1.2"/>
        <rect x="52.5" y="36.5" width="14.5" height="8.5" rx="3.2" fill="#111827" stroke="#CBD5E1" stroke-width="1.2"/>
        <line x1="47.5" y1="40" x2="52.5" y2="40" stroke="#CBD5E1" stroke-width="1.8"/>
        <line x1="35.5" y1="39" x2="40" y2="39" stroke="#60A5FA" stroke-width="1.4" stroke-linecap="round" opacity="0.8"/>
        <line x1="55" y1="39" x2="59.5" y2="39" stroke="#60A5FA" stroke-width="1.4" stroke-linecap="round" opacity="0.8"/>
        <!-- Camera Strap & Mini Camera on Belly -->
        <path d="M36 56 Q50 66 64 56" fill="none" stroke="#C85A32" stroke-width="2.2"/>
        <rect x="42" y="61" width="16" height="11" rx="2.5" fill="#2D3748"/>
        <rect x="46" y="59" width="6" height="2.5" rx="1" fill="#4A5568"/>
        <circle cx="50" cy="66.5" r="3.6" fill="#0E7C86" stroke="#E2E8F0" stroke-width="1.3"/>
        <circle cx="51" cy="65.5" r="1" fill="#FFFFFF" opacity="0.85"/>
      `;
      break;

    case 'mom':
      inner = `
        ${commonBase('#E4F4F5', '#274C5E', '#1E3C4B', '#F39CB2')}
        <!-- Gentle Smiling Eyes -->
        <circle cx="41.5" cy="41" r="2.7" fill="#1A2B34"/>
        <circle cx="42.4" cy="40" r="0.9" fill="#FFFFFF"/>
        <circle cx="58.5" cy="41" r="2.7" fill="#1A2B34"/>
        <circle cx="59.4" cy="40" r="0.9" fill="#FFFFFF"/>
        <path d="M38.5 39 L37 37.5" stroke="#1A2B34" stroke-width="1.1" stroke-linecap="round"/>
        <path d="M61.5 39 L63 37.5" stroke="#1A2B34" stroke-width="1.1" stroke-linecap="round"/>
        <!-- Wide-Brim Sun Hat -->
        <ellipse cx="50" cy="24" rx="28" ry="6.5" fill="#E8C98E" stroke="#C9A25B" stroke-width="1.2"/>
        <path d="M34 23 C35 12, 65 12, 66 23 Z" fill="#EED39E" stroke="#C9A25B" stroke-width="1.2"/>
        <path d="M34.5 21.5 Q50 25.5 65.5 21.5" fill="none" stroke="#0E7C86" stroke-width="3.2" stroke-linecap="round"/>
        <!-- Tiny Flat White Coffee Cup -->
        <rect x="65" y="61" width="11" height="11" rx="2" fill="#FFFFFF" stroke="#8C6239" stroke-width="1.3"/>
        <path d="M76 64 C79.5 64, 79.5 69, 76 69" fill="none" stroke="#8C6239" stroke-width="1.4"/>
        <path d="M68 58 Q69 55 70 58 M72 58 Q73 55 74 58" fill="none" stroke="#9CA3AF" stroke-width="1.1" stroke-linecap="round"/>
      `;
      break;

    case 'elder_sis':
      inner = `
        ${commonBase('#E6F3FC', '#315C7E', '#254A67', '#F2A7C2')}
        <!-- Calm Sparkling Eyes -->
        <circle cx="41.5" cy="41.5" r="2.8" fill="#182C3E"/>
        <circle cx="42.5" cy="40.4" r="1" fill="#FFFFFF"/>
        <circle cx="58.5" cy="41.5" r="2.8" fill="#182C3E"/>
        <circle cx="59.5" cy="40.4" r="1" fill="#FFFFFF"/>
        <!-- Snow Knit Beanie -->
        <path d="M31 28 C33 13, 67 13, 69 28 Z" fill="#7CC4E8" stroke="#4D9CC4" stroke-width="1.2"/>
        <rect x="29.5" y="25" width="41" height="6.5" rx="3.2" fill="#FFFFFF" stroke="#B6DFF5" stroke-width="1.2"/>
        <circle cx="50" cy="13" r="5" fill="#FFFFFF" stroke="#B6DFF5" stroke-width="1.2"/>
        <!-- Cozy Ice-Blue Scarf -->
        <path d="M31 54 Q50 61 69 54 L67 60 Q50 66 33 60 Z" fill="#7CC4E8" stroke="#4D9CC4" stroke-width="1"/>
        <path d="M56 58 L62 72 L55 73 L50 60 Z" fill="#5DB1DC" stroke="#4D9CC4" stroke-width="1"/>
        <!-- Floating Snowflakes -->
        <g stroke="#3B82B6" stroke-width="1.4" stroke-linecap="round">
          <line x1="18" y1="26" x2="18" y2="36"/><line x1="13" y1="31" x2="23" y2="31"/>
          <line x1="14.5" y1="27.5" x2="21.5" y2="34.5"/><line x1="21.5" y1="27.5" x2="14.5" y2="34.5"/>
          <line x1="81" y1="22" x2="81" y2="30"/><line x1="77" y1="26" x2="85" y2="26"/>
          <line x1="78.2" y1="23.2" x2="83.8" y2="28.8"/><line x1="83.8" y1="23.2" x2="78.2" y2="28.8"/>
        </g>
      `;
      break;

    case 'younger_sis':
      inner = `
        ${commonBase('#FCEEF3', '#49506B', '#3A4058', '#F688A7')}
        <!-- Cheerful Eyes -->
        <circle cx="41.5" cy="41.5" r="2.9" fill="#232234"/>
        <circle cx="42.5" cy="40.3" r="1.1" fill="#FFFFFF"/>
        <circle cx="58.5" cy="41.5" r="2.9" fill="#232234"/>
        <circle cx="59.5" cy="40.3" r="1.1" fill="#FFFFFF"/>
        <!-- Sakura Blossom Hairpin on Top Right -->
        <g transform="translate(63, 24)">
          <ellipse cx="0" cy="-6" rx="3.6" ry="5.5" fill="#F9B4C8" stroke="#E06C91" stroke-width="0.9"/>
          <ellipse cx="5.7" cy="-1.8" rx="3.6" ry="5.5" transform="rotate(72 5.7 -1.8)" fill="#F9B4C8" stroke="#E06C91" stroke-width="0.9"/>
          <ellipse cx="3.5" cy="4.8" rx="3.6" ry="5.5" transform="rotate(144 3.5 4.8)" fill="#F9B4C8" stroke="#E06C91" stroke-width="0.9"/>
          <ellipse cx="-3.5" cy="4.8" rx="3.6" ry="5.5" transform="rotate(216 -3.5 4.8)" fill="#F9B4C8" stroke="#E06C91" stroke-width="0.9"/>
          <ellipse cx="-5.7" cy="-1.8" rx="3.6" ry="5.5" transform="rotate(288 -5.7 -1.8)" fill="#F9B4C8" stroke="#E06C91" stroke-width="0.9"/>
          <circle cx="0" cy="0" r="2.6" fill="#FCE068"/>
        </g>
        <!-- Soft Pink Ribbon Bow -->
        <path d="M43 57 L50 60.5 L43 64 Z M57 57 L50 60.5 L57 64 Z" fill="#E8799B" stroke="#C95D7E" stroke-width="0.9"/>
        <circle cx="50" cy="60.5" r="2.4" fill="#F9B4C8" stroke="#C95D7E" stroke-width="0.9"/>
        <!-- Drifting Sakura Petals -->
        <ellipse cx="19" cy="30" rx="4.5" ry="2.5" transform="rotate(-30 19 30)" fill="#F7A6BF"/>
        <ellipse cx="82" cy="44" rx="4" ry="2.2" transform="rotate(35 82 44)" fill="#F7A6BF"/>
        <ellipse cx="22" cy="70" rx="3.5" ry="2" transform="rotate(20 22 70)" fill="#F9C1D3"/>
      `;
      break;

    case 'younger_bro':
    default:
      inner = `
        ${commonBase('#E6F5EC', '#1F4B3E', '#173A30', '#F4A28C')}
        <!-- Big Curious Sparkly Eyes! -->
        <circle cx="41" cy="41" r="4.1" fill="#122B24"/>
        <circle cx="42.5" cy="39.5" r="1.6" fill="#FFFFFF"/>
        <circle cx="39.7" cy="42.4" r="0.8" fill="#FFFFFF"/>
        <circle cx="59" cy="41" r="4.1" fill="#122B24"/>
        <circle cx="60.5" cy="39.5" r="1.6" fill="#FFFFFF"/>
        <circle cx="57.7" cy="42.4" r="0.8" fill="#FFFFFF"/>
        <!-- Explorer Cap -->
        <path d="M32 27 C34 15, 65 15, 67 27 Z" fill="#2E8B63" stroke="#1D6345" stroke-width="1.2"/>
        <path d="M30 26.5 Q52 24 75 29 Q64 31.5 32 28.5 Z" fill="#236E4E"/>
        <circle cx="50" cy="18" r="2" fill="#F2C14E"/>
        <!-- Binoculars Around Neck -->
        <path d="M36 55 Q50 61 64 55" fill="none" stroke="#D97E1F" stroke-width="2"/>
        <rect x="38" y="61" width="10" height="12" rx="4" fill="#2D3748" stroke="#1A202C" stroke-width="1"/>
        <rect x="52" y="61" width="10" height="12" rx="4" fill="#2D3748" stroke="#1A202C" stroke-width="1"/>
        <rect x="47" y="64" width="6" height="4" fill="#4A5568"/>
        <circle cx="43" cy="69" r="3" fill="#38BDF8" stroke="#E2E8F0" stroke-width="1"/>
        <circle cx="57" cy="69" r="3" fill="#38BDF8" stroke="#E2E8F0" stroke-width="1"/>
        <!-- Curious Sparkle Star -->
        <path d="M80 20 L81.8 24.5 L86.5 26 L81.8 27.5 L80 32 L78.2 27.5 L73.5 26 L78.2 24.5 Z" fill="#E8A938"/>
      `;
      break;
  }

  return `<svg${cls} width="${size}" height="${size}" viewBox="0 0 100 100" role="img" aria-label="${getMember(memberId).name}">${inner}</svg>`;
}
