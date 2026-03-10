// app/data/weddingData.ts

import { address } from "framer-motion/client"

// -----------------------------
// 🧩 Type Definitions
// -----------------------------

export interface Person {
  name: string
  photo: string
  childOrder?: string
  parent?: string
  // instagram?: string
}

export interface EventDetail {
  date: string
  day: string
  time: string
  location: string
  address: string
  mapLink: string
}

export interface Gift {
  logo: string
  name: string
  number: string
}

export interface GiftAddress {
  name: string
  address: string
}

// -----------------------------
// 💍 Bride & Groom Data
// -----------------------------

export const bride: Person = {
  name: 'Refa Shohifatul Hisni',
  photo: '/images/bride.jpeg',
  childOrder: 'Putri dari',
  parent: 'Bapak Asep Saepudin & Ibu Titin Herlina',
  // instagram: 'snacitra',
}

export const groom: Person = {
  name: 'Dedi Setiadi',
  photo: '/images/groom.jpeg',
  childOrder: 'Putra dari',
  parent: 'Alm.Bapak Iri Samsuri & Ibu Ikah Surtikah',
  // instagram: 'nekofutotta_',
}

// -----------------------------
// 🕊️ Wedding Events (Akad & Resepsi)
// -----------------------------

export const akad: EventDetail = {
  date: '25 Maret 2026',
  day: 'Rabu',
  time: '08:00 WIB',
  location: 'Acipark Tasikmalaya',
  address:
    'Jl. Cigeureung No.17, Nagarasari, Kec. Cipedes, Kota. Tasikmalaya, Jawa Barat 46132',
  mapLink: 'https://maps.app.goo.gl/nke54phmBeSRQuru6',
}

export const resepsi: EventDetail = {
  date: '25 Maret 2026',
  day: 'Rabu',
  time: '10:00 - 14:00 WIB',
  location: 'Acipark Tasikmalaya',
  address:
    'Jl. Cigeureung No.17, Nagarasari, Kec. Cipedes, Kota. Tasikmalaya, Jawa Barat 46132',
  mapLink: 'https://maps.app.goo.gl/nke54phmBeSRQuru6',
}

// -----------------------------
// 🎁 Gift Information
// -----------------------------

export const gifts: Gift[] = [
  {
    logo: '/images/rek1.svg',
    name: 'Refa Shohifatul Hisni',
    number: '4466 0102 5468 532',
  },
  {
    logo: '/images/rek2.png',
    name: 'Refa Shohifatul Hisni',
    number: '089662000068',
  },
]

export const giftAddress: GiftAddress[] =[
  {
    name: 'Refa Shohifatul Hisni',
    address: 'Jl. Leuwidahu Rt. 003 Rw. 004 Kel. Parakannyasag Kec. Indihiang Kota Tasikmalaya'
  },
  {
    name: 'Dedi Setiadi',
    address: 'Jl. Liunggunung Rt. 001 Rw. 006 Kel. Panyingkiran Kec. Indihiang Kota Tasikmalaya'
  }
]

// -----------------------------
// 🌸 Wedding Info Metadata
// -----------------------------

export const weddingInfo = {
  coupleNames: 'Refa & Dedi',
  date: 'Rabu, 25 Maret 2026',
  coverImage: '/images/cover.jpeg',
  verse:
    'Di antara tanda-tanda (kebesaran)-Nya ialah bahwa Dia menciptakan pasangan-pasangan untukmu dari (jenis) dirimu sendiri agar kamu merasa tenteram kepadanya. Dia menjadikan di antaramu rasa cinta dan kasih sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.',
  prayerText:
    'Ya Allah dengan segala kesucian hati, kami bersujud memohon ridho-Mu, untuk menuju sunnah Rasul-Mu, membentuk keluarga yang sakinah, mawaddah, warahmah.',
}
