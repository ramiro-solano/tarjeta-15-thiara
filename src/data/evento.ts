export interface Birthday {
    fecha: Date;
	name: string;
	direccion: string;
	horaInicio: string;
	codigoVestimenta: string;
	lugar: {
		nombre: string;
		mapaUrl: string;
	}
	confimacion: {
		fechaLimite: Date;
		numeroWhatsapp: string;
	}
	regalos: {
		titular: string;
		cbucvu?: string;
		alias?: string;
		mesaDeRegalos?: string;
	}
}

export const birthdayData: Birthday = {
  fecha: new Date('2026-09-12T22:00:00'),
  name: 'Thiara',
  direccion: 'Coyote Eventos',
  horaInicio: '22:00 hs',
  codigoVestimenta: 'Elegante sport',
  lugar: {
    nombre: 'Coyote Eventos',
    mapaUrl: 'https://maps.app.goo.gl/fqneKaxT3EJGgRkf9',
  },
  confimacion: {
    fechaLimite: new Date('2026-09-05T23:59:59'),
    numeroWhatsapp: '5493815403245',
  },
  regalos: {
    titular: 'Thiara Lujan gonzalez',
    cbucvu: '4530000800019020138095',
  },
};