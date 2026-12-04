/**
 * Generates a clean WhatsApp link with prefilled text.
 * Cleans non-numeric characters from the phone number.
 */
export function generateWhatsAppLink(phone: string, message?: string): string {
  const cleanNumber = phone.replace(/[^\d]/g, '');
  const encodedMessage = message ? encodeURIComponent(message) : '';
  return `https://wa.me/${cleanNumber}${encodedMessage ? `?text=${encodedMessage}` : ''}`;
}
