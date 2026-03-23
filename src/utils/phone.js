export const formatWhatsAppNumber = (phone) => {
  const cleaned = phone.replace(/\D/g, "");

  if (cleaned.startsWith("0")) {
    return `234${cleaned.slice(1)}`;
  }

  if (cleaned.startsWith("234")) {
    return cleaned;
  }

  return cleaned;
};