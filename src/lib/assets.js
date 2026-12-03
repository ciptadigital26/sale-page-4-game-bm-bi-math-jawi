/** Imej relatif (cth. 'testimoni/t1.jpg') → laluan dari folder public mengikut base build. */
export const assetUrl = (u) => (!u || /^(https?:|data:|blob:|\/)/.test(u) ? u : `${import.meta.env.BASE_URL}${u}`);
