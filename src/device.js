// What kind of device is this? index.html decides before loading, so phones also download the smaller pictures.
// 0 = computer, 1 = phone or tablet, 2 = phone that ran out of memory before (lightest settings)
export const LITE = (typeof window !== 'undefined' && window.LITE) | 0;
export const pick = (pc, phone, weak = phone) => LITE > 1 ? weak : LITE ? phone : pc;
