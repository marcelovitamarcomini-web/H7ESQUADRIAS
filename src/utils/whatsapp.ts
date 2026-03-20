export function buildWhatsAppLink(number: string, message: string) {
  const cleanedNumber = number.replace(/\D/g, '')

  return `https://wa.me/${cleanedNumber}?text=${encodeURIComponent(message)}`
}
