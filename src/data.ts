export const INFO = {
  // ⚠️ Telefones e e-mail abaixo ainda são os da M7: troque pelos da Zoraide.
  phone1: '+5585988660056', phone1Label: '(85) 98866-0056',
  phone2: '+5585997382976', phone2Label: '(85) 99738-2976',
  address: 'Rua Tulipa Negra, 1709 — Parque Presidente Vargas',
  city: 'Fortaleza/CE',
  hours: 'Seg–Dom · 9h–20h',
  email: '',
  instagram: 'https://www.instagram.com/zoraidefestas/',
  maps: 'https://www.google.com/maps/dir/?api=1&destination=' +
    encodeURIComponent('Rua Tulipa Negra, 1709 - Parque Presidente Vargas, Fortaleza - CE'),
  whatsapp: 'https://wa.me/5585988660056?text=' +
    encodeURIComponent('Olá! Encontrei a Zoraide Festas pelo app e gostaria de mais informações.'),
};
 
export const HIGHLIGHTS = [
  { icon: 'pricetag', text: 'Varejo e aluguéis' },
  { icon: 'heart', text: 'Atendimento personalizado' },
  { icon: 'bicycle', text: 'Entrega em Fortaleza e região' },
  { icon: 'ribbon', text: 'Produtos de qualidade' },
] as const;
 
export type Category = { id: string; title: string; desc: string; emoji: string; tint: string };
export const CATEGORIES: Category[] = [
  { id: 'baloes', title: 'Balões', desc: 'Látex, metalizados, números e letras.', emoji: '🎈', tint: '#FFE7EE' },
  { id: 'decoracao', title: 'Decoração', desc: 'Painéis, cortinas, faixas e kits temáticos.', emoji: '🎉', tint: '#FFF3CC' },
  { id: 'embalagens', title: 'Embalagens', desc: 'Caixas, sacos e cestas para doces e presentes.', emoji: '🎁', tint: '#DDF6F3' },
  { id: 'boleiras', title: 'Bandejas e boleiras', desc: 'Suportes para bolo e peças de mesa.', emoji: '🍰', tint: '#E3F4FD' },
  { id: 'velas', title: 'Velas e topos de bolo', desc: 'Numéricas, decorativas e temáticas.', emoji: '🕯️', tint: '#F0E6FA' },
  { id: 'descartaveis', title: 'Descartáveis', desc: 'Pratos, copos, talheres e guardanapos.', emoji: '🥳', tint: '#FFE9DC' },
];
 
// Cartela de cores: hex aproximados, ajuste conforme o seu estoque.
export const COLORS: [string, string][] = [
  ['Vermelho Quente','#D7263D'],['Coral','#FF6F61'],['Laranja Mandarim','#FF8A1F'],['Pêssego','#FFB48A'],
  ['Amarelo Sol','#FFD400'],['Dourado','#C9A227'],['Verde Lima','#9ACD32'],['Verde Bandeira','#0B8A3E'],
  ['Menta','#98E6C4'],['Tiffany','#81D8D0'],['Turquesa','#00A6A6'],['Azul Celeste','#7EC8F5'],
  ['Azul Royal','#1E4FD8'],['Azul Marinho','#14275C'],['Lilás','#B79BE0'],['Roxo Uva','#5E2A84'],
  ['Fúcsia','#D81B7A'],['Rosa Baby','#F8C8DC'],['Bordô','#7A1F2B'],['Chocolate','#5A3825'],
  ['Areia','#D9C5A0'],['Branco Polar','#FFFFFF'],['Prata','#B8BDC4'],['Preto Ébano','#111111'],
];
 