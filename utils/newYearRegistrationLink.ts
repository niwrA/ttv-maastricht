export function newYearRegistrationLink(locale: 'nl' | 'en') {
  const subject = locale === 'nl'
    ? 'Aanmelding nieuwjaarstoernooi – 10 januari 2027'
    : 'New Year tournament registration – 10 January 2027'
  const body = locale === 'nl'
    ? 'Beste Roland,\r\n\r\nIk wil me graag aanmelden voor het nieuwjaarstoernooi van TTV Maastricht op zondag 10 januari 2027 om 12.00 uur.\r\n\r\nNaam deelnemer: [vul in]\r\nCategorie: [jeugd of senior]\r\n\r\nMet vriendelijke groet,\r\n[vul je naam in]'
    : 'Hi Roland,\r\n\r\nI would like to register for the TTV Maastricht New Year tournament on Sunday, 10 January 2027 at 12:00 noon.\r\n\r\nParticipant name: [fill in]\r\nCategory: [junior or senior]\r\n\r\nKind regards,\r\n[your name]'

  return `mailto:roland.ummels@home.nl?cc=secretaristtvmaastricht@outlook.com&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
