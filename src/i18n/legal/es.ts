import type { LegalContent } from './types';

/**
 * Textos legales en español. Describen solo lo que el sitio hace de verdad.
 * Fuentes y puntos a validar con un profesional: ver PENDIENTES.md.
 */
const legal: LegalContent = {
  privacy: {
    description: 'Qué datos recoge el sitio de Debal Studio, para qué se usan, con quién se comparten y cómo ejercer tus derechos en Venezuela y en Brasil.',
    intro:
      'Esta política explica, en lenguaje claro, qué información recibimos cuando usas este sitio, para qué la usamos y qué derechos tienes. En resumen: solo recibimos los datos que tú escribes en el formulario de contacto, y únicamente si decides enviarlo.',
    sections: [
      {
        id: 'responsable',
        title: 'Quién es el responsable',
        blocks: [
          'Debal Studio es el nombre comercial con el que Zahir Alfonso El Debal Mora presta servicios de diseño y desarrollo web. Operamos en Brasil (Manaus) y en Venezuela.',
          'Zahir Alfonso El Debal Mora es el responsable de los datos que se reciben a través de este sitio. Para cualquier tema relacionado con tus datos personales, escríbenos a {email}.',
        ],
      },
      {
        id: 'datos',
        title: 'Qué datos recogemos',
        blocks: [
          'Solo los datos del formulario de contacto, y únicamente si lo envías:',
          [
            'Nombre (obligatorio).',
            'País y servicio que necesitas (obligatorios).',
            'Negocio o empresa, plazo deseado, plan de interés y si ya tienes web o dominio (opcionales).',
            'Tu email (opcional; solo si quieres que te respondamos por email).',
            'El mensaje que escribas.',
          ],
          'Si envías la consulta por email, se agregan automáticamente la fecha y hora del envío, el idioma del sitio y la versión de esta política que aceptaste. Esa información es el registro de tu consentimiento.',
          'Si eliges WhatsApp, el sitio solo abre tu aplicación con el mensaje armado: el envío lo haces tú, desde tu cuenta, y el mensaje nos llega como cualquier otro chat.',
          'No usamos cookies de seguimiento ni de publicidad (ver la Política de Cookies). Si el sitio mide visitas, lo hace con Cloudflare Web Analytics, que no usa cookies y solo muestra cifras agregadas.',
        ],
      },
      {
        id: 'finalidad',
        title: 'Para qué los usamos',
        blocks: [
          'Usamos tus datos únicamente para responder tu consulta y, si lo solicitas, preparar una propuesta y un presupuesto. No los usamos para enviarte publicidad, no los vendemos y no los cedemos a terceros con fines comerciales.',
        ],
      },
      {
        id: 'venezuela',
        title: 'Si estás en Venezuela',
        blocks: [
          'Venezuela no tiene, a la fecha, una ley integral de protección de datos personales. Esta política se basa en las garantías de la Constitución de la República Bolivariana de Venezuela y en la legislación vigente:',
          [
            'Artículo 28 (habeas data): tienes derecho a acceder a la información y a los datos sobre ti que consten en registros, a conocer el uso que se haga de ellos y su finalidad, y a pedir su actualización, rectificación o destrucción si son erróneos o afectan ilegítimamente tus derechos.',
            'Artículo 60: protección de tu honor, vida privada, intimidad, propia imagen, confidencialidad y reputación, y límites al uso de la informática para garantizarlos.',
            'Ley Especial contra los Delitos Informáticos (2001), que sanciona, entre otras conductas, la violación de la privacidad de la data o información de carácter personal.',
          ],
          'Tratamos tus datos con tu consentimiento, expresado al marcar la casilla "Acepto la Política de Privacidad" y enviar el formulario, y solo para la finalidad descrita arriba.',
        ],
      },
      {
        id: 'brasil',
        title: 'Si estás en Brasil (LGPD)',
        blocks: [
          'El tratamiento cumple con la Ley General de Protección de Datos Personales (LGPD, Ley N.º 13.709/2018). Las bases legales son:',
          [
            'Tu consentimiento (artículo 7, inciso I), que das al marcar la casilla y enviar el formulario.',
            'La realización de diligencias preliminares relacionadas con un contrato, a tu pedido (artículo 7, inciso V): responder tu consulta y preparar un presupuesto.',
          ],
          'Puedes retirar tu consentimiento en cualquier momento, sin que eso afecte lo hecho antes.',
        ],
      },
      {
        id: 'conservacion',
        title: 'Cuánto tiempo los conservamos',
        blocks: [
          [
            'Si tu consulta no termina en una contratación, conservamos tus datos hasta 12 meses desde el último contacto y después los eliminamos.',
            'Si trabajamos juntos, los conservamos mientras dure la relación y durante los plazos que exija la ley aplicable (por ejemplo, para facturación).',
          ],
          'Puedes pedir que los eliminemos antes en cualquier momento (ver "Tus derechos").',
        ],
      },
      {
        id: 'terceros',
        title: 'Con quién se comparten',
        blocks: [
          'Para que el sitio funcione usamos estos proveedores, que procesan solo lo necesario para prestar su servicio:',
          [
            'Web3Forms (Web3Creative, India): recibe el formulario cuando eliges "Enviar por email" y nos lo reenvía por correo. Según su documentación, no guarda el contenido de los formularios, sus servidores están en Estados Unidos y sus registros técnicos, que pueden incluir datos como la dirección IP, se borran periódicamente.',
            'Gmail (Google): es nuestro proveedor de correo electrónico. Recibe y almacena los mensajes que nos envías por email y nuestras respuestas.',
            'WhatsApp (Meta): solo si eliges ese canal. El mensaje lo envías tú desde tu aplicación, con las condiciones de WhatsApp.',
            'Cloudflare: aloja el sitio y, si está activa, ofrece la analítica sin cookies (ver la Política de Cookies).',
          ],
        ],
      },
      {
        id: 'transferencias',
        title: 'Transferencia internacional de datos',
        blocks: [
          'Web3Forms, Google y Cloudflare pueden procesar datos fuera de Brasil y de Venezuela, por ejemplo en Estados Unidos. Esas transferencias son necesarias para recibir y responder la consulta que nos haces.',
          'Para quienes están en Brasil, se realizan conforme al artículo 33 de la LGPD, en particular cuando son necesarias para las diligencias preliminares de un contrato que tú pides (inciso IX, en relación con el artículo 7, inciso V), y solo con proveedores que se dedican a prestar estos servicios de forma segura.',
        ],
      },
      {
        id: 'derechos',
        title: 'Tus derechos',
        blocks: [
          'Puedes solicitarnos en cualquier momento:',
          [
            'Confirmación y acceso: saber si tenemos datos tuyos y cuáles son.',
            'Actualización y rectificación: corregir datos inexactos, incompletos o desactualizados.',
            'Eliminación o destrucción: que borremos tus datos.',
            'Información sobre con quién los compartimos y sobre la posibilidad de no dar tu consentimiento y sus consecuencias.',
            'Retiro del consentimiento y oposición.',
            'Si estás en Brasil, además: anonimización o bloqueo de datos innecesarios o excesivos, y portabilidad (LGPD, artículo 18).',
          ],
          'Para ejercerlos, escríbenos a {email} desde el email que usaste o indicando los datos de tu consulta. Respondemos dentro de los plazos que establece la ley aplicable.',
          'Si estás en Brasil y consideras que no atendimos bien tu solicitud, puedes presentar un reclamo ante la Autoridad Nacional de Protección de Datos (ANPD). En Venezuela, puedes ejercer la acción de habeas data ante los tribunales, según el artículo 28 de la Constitución.',
        ],
      },
      {
        id: 'seguridad',
        title: 'Seguridad',
        blocks: [
          'El sitio funciona siempre con conexión cifrada (HTTPS) y el acceso a las consultas está limitado al responsable.',
        ],
      },
      {
        id: 'menores',
        title: 'Menores de edad',
        blocks: ['Este sitio está dirigido a negocios y profesionales. No recogemos a sabiendas datos de menores de 18 años.'],
      },
      {
        id: 'cambios',
        title: 'Cambios en esta política',
        blocks: [
          'Si cambiamos esta política, publicamos la nueva versión en esta página con su número y fecha. Versión vigente: {version} ({date}).',
        ],
      },
      {
        id: 'nota',
        title: 'Nota',
        blocks: ['Este documento es informativo y no reemplaza asesoría legal.'],
      },
    ],
  },

  cookies: {
    description: 'El sitio de Debal Studio no usa cookies de seguimiento ni de publicidad. Qué guarda en tu dispositivo y por qué no hay banner de cookies.',
    intro:
      'Corto y claro: este sitio no usa cookies de seguimiento ni de publicidad. Solo guarda en tu navegador unos pocos datos esenciales para que funcione bien, y esos datos no salen de tu dispositivo.',
    sections: [
      {
        id: 'que-no-usamos',
        title: 'Lo que no usamos',
        blocks: ['No usamos Google Analytics, Google Tag Manager, píxeles de redes sociales ni cookies de publicidad o de perfilado.'],
      },
      {
        id: 'almacenamiento',
        title: 'Lo que se guarda en tu dispositivo',
        blocks: [
          'El sitio usa el almacenamiento local del navegador (no son cookies y no se envían a ningún servidor) solo para esto:',
          [
            'debal:locale (almacenamiento local): el idioma que elegiste, para mostrarte el sitio en ese idioma la próxima vez.',
            'debal:contact-draft (almacenamiento local): el borrador del formulario de contacto, para que no pierdas lo que escribiste. Se borra al enviar la consulta.',
            'debal:intro (almacenamiento de sesión): indica que ya viste la animación del logo, para no repetirla. Se borra al cerrar la pestaña.',
          ],
        ],
      },
      {
        id: 'analitica',
        title: 'Analítica sin cookies',
        blocks: [
          'Si el sitio mide visitas, usa Cloudflare Web Analytics. Según la documentación de Cloudflare, no usa cookies ni almacenamiento local, y no identifica ni sigue a las personas. Solo muestra cifras agregadas, como la cantidad de visitas, las páginas más vistas, el país, el tipo de dispositivo o el navegador.',
        ],
      },
      {
        id: 'banner',
        title: 'Por qué no hay banner de cookies',
        blocks: [
          'Lo que se guarda es esencial para funciones que tú usas (idioma, borrador e intro) y la analítica no usa cookies. Por eso no hace falta pedirte consentimiento con un banner de cookies.',
        ],
      },
      {
        id: 'borrar',
        title: 'Cómo borrar estos datos',
        blocks: [
          'Puedes borrarlos en cualquier momento desde la configuración de tu navegador ("Borrar datos de navegación" o "Datos de sitios"). El sitio seguirá funcionando igual.',
        ],
      },
      {
        id: 'contacto-cookies',
        title: 'Contacto',
        blocks: ['Si tienes dudas sobre esta política, escríbenos a {email}.'],
      },
      {
        id: 'nota',
        title: 'Nota',
        blocks: ['Este documento es informativo y no reemplaza asesoría legal.'],
      },
    ],
  },

  terms: {
    description: 'Condiciones de uso del sitio de Debal Studio: uso, propiedad intelectual, presupuestos, responsabilidad y ley aplicable.',
    intro: 'Al usar este sitio aceptas estas condiciones. Son pocas y están escritas para que se entiendan.',
    sections: [
      {
        id: 'uso',
        title: 'Uso del sitio',
        blocks: [
          'Este sitio presenta los servicios de Debal Studio, el estudio de diseño y desarrollo web de Zahir Alfonso El Debal Mora. Puedes navegarlo libremente y usar el formulario para hacer consultas. Te pedimos no usarlo para enviar contenido ilegal, ofensivo o automatizado (spam).',
        ],
      },
      {
        id: 'propiedad',
        title: 'Propiedad intelectual',
        blocks: [
          'Los textos, el diseño, el logo y la marca Debal Studio, las ilustraciones y el código de este sitio pertenecen a Debal Studio, salvo que se indique otra cosa. No puedes copiarlos ni reutilizarlos sin permiso por escrito.',
        ],
      },
      {
        id: 'informacion',
        title: 'Información orientativa y presupuestos',
        blocks: [
          'La información del sitio sobre servicios, planes y plazos es orientativa. Cada proyecto se presupuesta a medida: el alcance, los plazos, el precio y las condiciones de pago se acuerdan por escrito con cada cliente antes de empezar. Lo publicado en este sitio no es una oferta vinculante.',
        ],
      },
      {
        id: 'enlaces',
        title: 'Servicios y enlaces de terceros',
        blocks: [
          'El sitio puede abrir servicios de terceros, como WhatsApp, o enlazar a otros sitios. Esos servicios tienen sus propias condiciones y Debal Studio no es responsable de su contenido ni de su funcionamiento.',
        ],
      },
      {
        id: 'responsabilidad',
        title: 'Limitación de responsabilidad',
        blocks: [
          'Hacemos lo posible para que el sitio funcione bien y su información sea correcta, pero no podemos garantizar que esté siempre disponible o libre de errores.',
          'En la medida en que la ley lo permita, Debal Studio no responde por daños derivados del uso del sitio o de la imposibilidad de usarlo, salvo en casos de dolo o culpa grave. Esto no limita los derechos que la ley te reconozca como consumidor.',
        ],
      },
      {
        id: 'ley',
        title: 'Ley aplicable',
        blocks: [
          'Estas condiciones se rigen por las leyes de la República Federativa del Brasil, sin perjuicio de los derechos que te reconozcan las normas de protección al consumidor de tu país: en Brasil, el Código de Defensa del Consumidor (Ley N.º 8.078/1990); en Venezuela, la normativa vigente sobre el acceso de las personas a bienes y servicios.',
        ],
      },
      {
        id: 'cambios-terminos',
        title: 'Cambios y contacto',
        blocks: ['Podemos actualizar estas condiciones; la fecha de la última versión figura arriba. Por cualquier consulta, escríbenos a {email}.'],
      },
      {
        id: 'nota',
        title: 'Nota',
        blocks: ['Este documento es informativo y no reemplaza asesoría legal.'],
      },
    ],
  },
};

export default legal;
