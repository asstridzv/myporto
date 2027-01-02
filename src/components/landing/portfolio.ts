export const instagram = 'https://www.instagram.com/asstridzv/';
export const linkedin = 'https://www.linkedin.com/in/astridekaningsih/';
export const tiktok = 'https://www.tiktok.com/@asstridzv';
export const discord = 'https://discord.gg/gUqgg8fTrc';

export const posts = {
  ambassador: 'DWlbVERk4Pi',
  recap: 'DbLZj6yE2kY',
  yudisium: 'DdxYx7mTlpg',
  mandalika: 'DhZFcSwSrkk',
  grandPrix: 'DeapYgxEwzg',
  menataHati: 'DdvYeK9k1By',
  coffee: 'DakSYOzk9LG',
  coast: 'DFVEG5uT6gN',
};

export function postUrl(id: string, slide = 1) {
  return `${instagram}p/${id}/${slide === 1 ? '' : `?img_index=${slide}`}`;
}
