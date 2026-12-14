/**
 * Dados de contato e links oficiais da CasaBelga.
 * Edite aqui: tudo no site lê deste arquivo.
 */
export const SITE = {
  name: 'CasaBelga',
  whatsappNumber: '5582988259470',
  whatsappDisplay: '(82) 98825-9470',
  phoneE164: '+5582988259470',
  instagramHandle: '@casabelga_barradesaomiguel',
  instagramUrl: 'https://www.instagram.com/casabelga_barradesaomiguel/',
  airbnbUrl: 'https://www.airbnb.com.br/rooms/1059319376474711999',
  googleMapsUrl:
    'https://www.google.com/maps/place/Condom%C3%ADnio+Gran+Can%C3%A1ria/@-9.8344384,-35.8911809,17z/data=!4m14!1m7!3m6!1s0x703ffdf97d7f75d:0x980413aa7cfd456f!2sArquip%C3%A9lago+do+Sol!8m2!3d-9.8344384!4d-35.888606!16s%2Fg%2F11gcm0j9_b!3m5!1s0x703ffde82309743:0x23360be005dc2b82!8m2!3d-9.8341791!4d-35.8902548!16s%2Fg%2F11cn6745ld',
  wazeUrl:
    'https://www.waze.com/pt-BR/live-map/directions/br/al/arquipelago-do-sol?to=place.ChIJXffXl9__AwcRb0X9fKoTBJg',
  instagramPosts: {
    video: 'https://www.instagram.com/p/DTYwPtREo9U/',
    photo: 'https://www.instagram.com/p/DIy0AAbJK9K/?img_index=1',
  },
  condominium: 'Condomínio Arquipélago do Sol - Grand Canaria',
  city: 'Barra de São Miguel',
  state: 'AL',
  stateName: 'Alagoas',
  postalCode: '57180-000',
  geo: { lat: -9.8341791, lng: -35.8902548 },
  checkin: '15:00',
  checkout: '12:00',
  maxGuests: 20,
  bedrooms: 5,
  suites: 3,
  beds: 15,
  credit: 'LOTT Digital Solutions',
  /**
   * Endereço do site da Villa Bosque (botão "Conhecer a Villa Bosque" na página inicial).
   * Enquanto estiver vazio, o botão aparece como "Em breve".
   */
  villaBosqueUrl: 'https://villa-bosque-rpsf.vercel.app/villa-bosque/' as string,
} as const;

export const waLink = (message: string) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
