/**
 * Shared WhatsApp invitation message template builder used by both SharePage and WhatsAppShareModal.
 */
export const buildWhatsAppTemplates = (gather, publicUrl, customNote = '') => {
  if (!gather) {
    return { warm: '', elegant: '', minimal: '' };
  }

  let formattedDate = 'Date TBA';
  if (gather.eventDate) {
    try {
      const d = new Date(gather.eventDate);
      formattedDate = d.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch {
      formattedDate = gather.eventDate;
    }
  }

  const formatTimeStr = (t) => {
    if (!t) return '';
    if (Array.isArray(t)) return `${String(t[0]).padStart(2, '0')}:${String(t[1] || 0).padStart(2, '0')}`;
    return String(t).slice(0, 5);
  };

  const startStr = formatTimeStr(gather.startTime);
  const endStr = formatTimeStr(gather.endTime);
  const formattedTime = startStr
    ? `${startStr}${endStr ? ` — ${endStr}` : ''}`
    : 'Time TBA';

  const venueText = gather.venue?.venueName
    ? `${gather.venue.venueName}${gather.venue.address ? `, ${gather.venue.address}` : ''}`
    : 'Venue details on page';

  const title = gather.title || 'Our Gathering';

  return {
    warm: [
      `✨ *You're invited!*`,
      ``,
      `*${title}*`,
      ``,
      `📅 *When:* ${formattedDate}`,
      `⏰ *Time:* ${formattedTime}`,
      `📍 *Where:* ${venueText}`,
      customNote ? `💬 *Note:* ${customNote}` : null,
      ``,
      `View invitation and RSVP:`,
      `👉 ${publicUrl}`,
      ``,
      `Looking forward to seeing you! 🥂`
    ].filter(line => line !== null).join('\n'),

    elegant: [
      `💐 *Save the Date*`,
      ``,
      `We would love for you to join us for:`,
      `*${title}*`,
      ``,
      `📅 *Date:* ${formattedDate}`,
      `⏰ *Time:* ${formattedTime}`,
      `📍 *Venue:* ${venueText}`,
      customNote ? `📝 *Note:* ${customNote}` : null,
      ``,
      `View details and RSVP:`,
      `👉 ${publicUrl}`,
      ``,
      `Can't wait to celebrate together! ❤️`
    ].filter(line => line !== null).join('\n'),

    minimal: [
      `*${title}*`,
      ``,
      `• *Date:* ${formattedDate} (${formattedTime})`,
      `• *Location:* ${venueText}`,
      customNote ? `• *Note:* ${customNote}` : null,
      `• *RSVP & Details:* ${publicUrl}`,
      ``,
      `See you there!`
    ].filter(line => line !== null).join('\n')
  };
};
