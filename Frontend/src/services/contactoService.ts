import emailjs from '@emailjs/browser';
import { siteConfig } from '../config/siteConfig';
import type { LeadPayload } from '../types';

export interface ContactoPayload extends LeadPayload {
  servicio?: string;
}

const isPlaceholder = (value?: string): boolean =>
  !value || value.trim() === '' || value.trim().startsWith('your_');

export const contactoService = {
  async enviarContacto(payload: ContactoPayload): Promise<{ success: boolean; message: string }> {
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

    if (isPlaceholder(serviceId) || isPlaceholder(templateId) || isPlaceholder(publicKey)) {
      throw new Error(
        'Falta configurar EmailJS. Define VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID y VITE_EMAILJS_PUBLIC_KEY en .env.'
      );
    }

    const templateParams: Record<string, string> = {
      from_name: payload.nombre,
      from_email: payload.email,
      reply_to: payload.email,
      to_email: siteConfig.contact.email.primary,
      subject: `Nuevo Lead Web - ${siteConfig.company.name}: ${payload.nombre}`,
      nombre: payload.nombre,
      email: payload.email,
      telefono: payload.telefono || 'No especificado',
      empresa: payload.empresa || 'No especificada',
      servicio: payload.servicio || 'Consulta General',
      tipo: payload.tipo || 'contacto',
      mensaje: payload.mensaje,
    };

    const response = await emailjs.send(serviceId!, templateId!, templateParams, {
      publicKey: publicKey!,
    });

    if (response.status < 200 || response.status >= 300) {
      throw new Error('Error al enviar el formulario por EmailJS.');
    }

    return {
      success: true,
      message: '¡Gracias por contactarnos! Tu solicitud ha sido enviada con éxito.',
    };
  },
};

export default contactoService;
