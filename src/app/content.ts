// Contenido de la página principal.
//
// Antes este contenido se pedía en cada build a un Strapi Cloud
// (kind-hero-bfaf8ed1e1.strapiapp.com) y las imágenes se servían desde su CDN.
// En diciembre de 2026 ese proyecto ya no respondía (ni la API ni las imágenes).
// El texto se recuperó tal cual de la versión publicada en avba.es y las
// imágenes apuntan a /public, que ya contenía los mismos archivos que se usaban
// antes de Strapi.
//
// Los campos con HTML (títulos y descripciones que lo llevan) se pintan con
// dangerouslySetInnerHTML: escribir aquí solo HTML de confianza.
import type { ComponentProps } from 'react';
import type { Header } from './components/Header';
import type { AboutUs } from './sections/AboutUs';
import type { HowToAdopt } from './sections/HowToAdopt';
import type { Volunteer } from './sections/Volunteer';
import type { Donations } from './sections/Donations';
import type { Team } from './sections/Team';
import type { Help } from './sections/Help';
import type { Footer } from './components/Footer';

export const content = {
  header: {
    logo: '/avba.png',
    longTitle: 'Asociación de Voluntarios por el Bienestar Animal de Láchar y Peñuelas',
    shortTitle: 'AVBA',
  } satisfies ComponentProps<typeof Header>,
  aboutUs: {
    title: '¿QUIÉNES SOMOS?',
    description: 'La Asociación de Voluntarios por el Bienestar Animal de Láchar y Peñuelas (AVBA) es una entidad sin ánimo de lucro fundada en 2021. Su objetivo es ayudar a los animales abandonados en los pueblos de Láchar y Peñuelas, que están situados a unos 20km de Granada, en el sur de España.',
    backgroundImage: '/avba-refugee.jpeg',
  } satisfies ComponentProps<typeof AboutUs>,
  howToAdopt: {
    title: 'Quiero adoptar un gato… <span class="highlight-title">¿Cómo se hace?</span>',
    description: `<p>
Albergamos alrededor de <span class="highlight">50 gatos</span> de rescate que necesitan un hogar y familia permanentes. Tenemos machos y hembras, gatitos jóvenes y abuelitos, además de un montón de colores, tamaños y personalidades. Por lo tanto, siempre que sea posible, recomendamos que el primer paso sea que el adoptante venga a conocerlos en persona. Esta visita también nos permite a conocer al adoptante, comprobar que la adopción será conforme con nuestros requisitos, y ayudar con la elección del gato. En el caso de que no sea posible que el adoptante venga de visita, mandamos un cuestionario. Una vez que el adoptante haya elegido, se hace una cita con nuestros veterinarios para una última revisión del gato y para ponerle microchip. Para formalizar la adopción, el adoptante firma un contrato en el cual se compromete a cuidar al animal etc.
</p>

<p>
Todos nuestros gatos vienen vacunados, desparasitados, testados por leucemia e inmunodeficiencia (tras una cuarentena mínima de 28 días) y esterilizados (en el caso de gatitos demasiados jóvenes para esterilización, ésta será obligatoria antes de que el animal cumpla seís meses de edad y, en el caso de hembras, antes del primer celo). El gato es <span class="highlight">100% gratis</span>, pero siempre pedimos que el adoptante aporte 100€ para cubrir una parte de los gastos veterinarios.
</p>
<p>
En el caso de gatos mayores de cinco años, o animales con enfermedades crónicas u otra discapacidad, la contribución del adoptante es opcional.
</p>`,
    image: '/cat-main.jpg',
  } satisfies ComponentProps<typeof HowToAdopt>,
  volunteer: {
    title: '¿Quieres ser voluntario?',
    description: 'Somos poca gente y siempre nos viene bien tener a más voluntarios.Buscamos a personas responsables con más de 13 años que nos pueden ayudar con:',
    image: '/volunteers2.jpg',
    list: `El cuidado y alimentación de nuestros gatos
La limpieza y mantenimiento de nuestra sede
Recogidas solitarias de comida en tiendas tales como Kiwoko
El transporte de animales (visitas al veterinario) y materiales
Publicaciones en las redes sociales
Solicitudes de ayudas y subvenciones
Organización de eventos, y participación en ellos
Recaudación de fondos
¡Y mil cosas más!`,
  } satisfies ComponentProps<typeof Volunteer>,
  donations: {
    title: '¿Cómo puedo hacer una donación?',
    description: ` La Asociación de Voluntarios por el Bienestar Animal de Láchar y
          Peñuelas es una entidad sin ánimo de lucro con muy pocos recursos. POR
          DESGRACIA, RESCATAR ANIMALES CUESTA MUY CARO En 2023, gastamos unos
          <span class="highligth">35.000€</span> solo en
          veterinarios, y cada mes nuestros gatos comen alrededor de 200kg de
          pienso. También necesitan arena, mantas, rascadores, juguetes y mil
          otras cosas para tener una vida digna y feliz.`,
    descriptionExtra: 'SIN DONACIONES, NO PODEMOS SEGUIR AYUDANDO A GATOS ABANDONADOS',
    donations: [
      {
        id: 'teaming',
        title: 'Teaming',
        description: 'Desde 1 € al mes',
        image_size: 30,
        link: 'https://www.teaming.net/avbaanimales-grupo',
        image: {
          id: 'teaming',
          url: '/teaming_logo.jpg',
        },
      },
      {
        id: 'bizum',
        title: 'Bizum',
        description: '684173059 o con el código 06382 en la sección de "Donar" de la aplicación',
        image_size: 30,
        image: {
          id: 'bizum',
          url: '/Bizum.svg',
        },
      },
      {
        id: 'paypal',
        title: 'PayPal',
        description: 'avba.lachar@gmail.com',
        image_size: 30,
        image: {
          id: 'paypal',
          url: '/paypal.png',
        },
      },
      {
        id: 'transferencia',
        title: 'Transferencia bancaria',
        description: 'IBAN: ES44 2100 1190 7002 0016 6195     SWIFT: CAIXESBBXXX',
        image_size: 25,
        image: {
          id: 'transferencia',
          url: '/caixabank.png',
        },
      },
    ],
  } satisfies ComponentProps<typeof Donations>,
  team: {
    title: '¡Un equipo maravilloso!',
    description: `<p>
Somos un grupo pequeño de personas concienciadas de todas edades que
            quieren ayudar a los animales abandonados. Algunos somos andaluces
            de toda la vida, pero también contamos con voluntarios de Italia,
            Austria, Reino Unido e incluso Australia.
</p>
<p class="highligth">
¿Te animas a juntarte?
</p>
<p>
 Siempre nos viene bien tener a más gente, así que <span class="highligth">¡ponte en contacto con nosotros! </span></p>`,
    image: '/volunteers.jpg',
  } satisfies ComponentProps<typeof Team>,
  help: {
    title: '¿Cómo puedo ayudaros?',
    description: `La Asociación de Voluntarios por el Bienestar Animal de Láchar y
          Peñuelas es una entidad sin ánimo de lucro. Dependemos de donaciones,
          voluntarios, casas de acogida y seguidores en las redes sociales para
          seguir ayudando a los animales abandonados.`,
    socialNetworksTitle: 'PUEDES SEGUIRNOS EN LAS REDES',
    socialNetworksDescription: `Dar un <q>me gusta</q> y compartir nuestras publicaciones (tanto
          si es un gato en adopción como una factura que tenemos que pagar, por
          ejemplo) nos ayuda a llegar a un público más amplio.`,
    helpList: [
      {
        label: 'Dona',
        link: '#dona',
      },
      {
        label: 'Hazte Voluntario',
        link: '#voluntario',
      },
    ],
  } satisfies ComponentProps<typeof Help>,
  footer: {
    socialNetwork: [
      {
        label: 'Facebook',
        icon: 'FaFacebook',
        link: 'https://www.facebook.com/share/1YeHe3MQwj/?mibextid=wwXIfr',
      },
      {
        label: 'Instagram',
        icon: 'FaInstagram',
        link: 'https://www.instagram.com/avba.lachar?igsh=d2R4eGRjYXh1eTlz&utm_source=qr',
      },
      {
        label: 'Twitter/X',
        icon: 'FaXTwitter',
        link: 'https://x.com/AVBAanimales?t=RK3UA8cA4UiUU2-jz0KXZg&s=08',
      },
      {
        label: 'Tiktok',
        icon: 'FaTiktok',
        link: 'https://www.tiktok.com/@refugioavba?_t=ZN-8wLhMe6qmZS&_r=1',
      },
      {
        label: 'Whatsapp',
        icon: 'FaWhatsapp',
        link: 'https://wa.me/34657236105',
      },
      {
        label: 'Email',
        icon: 'FaEnvelope',
        link: 'mailto:avbaanimales@gmail.com',
      },
    ],
  } satisfies ComponentProps<typeof Footer>,
};
