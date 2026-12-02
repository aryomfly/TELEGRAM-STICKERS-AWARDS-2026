// СЛУЖЕБНЫЙ ФАЙЛ САЙТА. НЕ РЕДАКТИРОВАТЬ.
// Для изменения статистики открой numbers.js — там только числа.
window.STICKER_AWARDS_CONFIG = { rankingUnlocked: false };
window.STICKER_DATA = {
  stickers: Array.from({ length: 215 }, (_, index) => {
    const id = index + 1;
    return { id, pack: id <= 120 ? 1 : 2, image: `${id}.jpg` };
  })
};
