/**
 * DEMO LEVEL 1 (terbina dalam) — 5 soalan setiap subjek.
 * Jika admin menetapkan "Pautan Demo" bagi produk, pautan itu digunakan
 * dan demo terbina dalam ini tidak dipaparkan untuk produk tersebut.
 */
export const DEMO_LEVELS = {
  'bahasa-melayu': {
    title: 'Bahasa Melayu Adventure',
    questions: [
      { prompt: 'Pilih ejaan yang betul bagi gambar ini:', visual: '🦋', options: ['Rama-rama', 'Ramaa-rama', 'Rama rama', 'Rammarama'], answer: 0 },
      { prompt: 'Lengkapkan ayat: “Adik ___ susu di dapur.”', visual: '🥛', options: ['minum', 'tidur', 'lari', 'tulis'], answer: 0 },
      { prompt: 'Apakah nama haiwan ini?', visual: '🐔', options: ['Itik', 'Ayam', 'Angsa', 'Burung'], answer: 1 },
      { prompt: 'Apakah lawan bagi perkataan “besar”?', visual: '🐘', options: ['Tinggi', 'Panjang', 'Kecil', 'Berat'], answer: 2 },
      { prompt: 'Gabungkan suku kata: bu + ku', visual: '📘', options: ['kubu', 'buku', 'baku', 'kuba'], answer: 1 }
    ]
  },
  'bahasa-inggeris': {
    title: 'Gemva English',
    questions: [
      { prompt: 'Choose the correct word for this fruit:', visual: '🍍', options: ['Watermelon', 'Pineapple', 'Strawberry', 'Banana'], answer: 1 },
      { prompt: 'Choose the correct spelling:', visual: '🐱', options: ['kat', 'cet', 'cat', 'catt'], answer: 2 },
      { prompt: 'Complete the sentence: “I ___ a student.”', visual: '🎒', options: ['am', 'is', 'are', 'be'], answer: 0 },
      { prompt: 'What is the opposite of “hot”?', visual: '🔥', options: ['warm', 'cold', 'big', 'wet'], answer: 1 },
      { prompt: 'What colour is this?', visual: '🍎', options: ['Blue', 'Green', 'Yellow', 'Red'], answer: 3 }
    ]
  },
  matematik: {
    title: 'Gemva Math Block Master',
    questions: [
      { prompt: 'Selesaikan:', visual: '7 + 8 = ?', options: ['14', '16', '15', '13'], answer: 2 },
      { prompt: 'Selesaikan:', visual: '12 − 5 = ?', options: ['7', '6', '8', '17'], answer: 0 },
      { prompt: 'Ada 3 pinggan. Setiap pinggan ada 2 epal. Berapa jumlah epal?', visual: '🍎🍎 🍎🍎 🍎🍎', options: ['5', '6', '8', '9'], answer: 1 },
      { prompt: 'Apakah nombor selepas 49?', visual: '49 → ?', options: ['48', '40', '59', '50'], answer: 3 },
      { prompt: 'Ali ada RM10. Dia membeli buku berharga RM4. Berapakah baki wangnya?', visual: '💵', options: ['RM6', 'RM14', 'RM5', 'RM4'], answer: 0 }
    ]
  },
  jawi: {
    title: 'Lari Jawi',
    rtlVisual: true,
    questions: [
      { prompt: 'Pilih huruf Jawi bagi bunyi “Ba”:', visual: '🔤 Ba', options: ['ت', 'ب', 'ث', 'ن'], answer: 1 },
      { prompt: 'Huruf ini dibaca sebagai…', visual: 'ا', options: ['Alif', 'Lam', 'Dal', 'Ra'], answer: 0 },
      { prompt: 'Huruf ini dibaca sebagai…', visual: 'م', options: ['Nun', 'Wau', 'Mim', 'Lam'], answer: 2 },
      { prompt: 'Baca perkataan Jawi ini:', visual: 'ماتا', options: ['kata', 'mata', 'bata', 'peta'], answer: 1 },
      { prompt: 'Baca perkataan Jawi ini:', visual: 'بولا', options: ['bola', 'batu', 'buku', 'bila'], answer: 0 }
    ]
  }
};
