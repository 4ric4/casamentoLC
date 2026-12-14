export class WeddingLocation {
  constructor(title, name, address, mapsUrl) {
    this.title = title
    this.name = name
    this.address = address
    this.mapsUrl = mapsUrl
  }
}

export class WeddingEvent {
  constructor() {
    this.couple = { firstName: 'Leandro', secondName: 'Caroline' }
    this.date = new Date('2027-02-06T20:00:00-03:00')
    this.locations = [
      new WeddingLocation(
        'IGREJA',
        'Paróquia Nossa Senhora Imaculada da Conceição',
        'Gama, Brasília — DF',
        'https://maps.app.goo.gl/vA2ka1vE3ZvsLgfV9?g_st=iw',
      ),
      new WeddingLocation(
        'SALÃO',
        'Espaço Grand Jardim',
        'Gama, Brasília — DF',
        'https://maps.app.goo.gl/UwqCrXjN5Yxsu9LU8?g_st=iw',
      ),
    ]
  }

  get dateLabel() {
    return new Intl.DateTimeFormat('pt-BR', {
      weekday: 'long', day: '2-digit', month: 'long', year: 'numeric',
      timeZone: 'America/Sao_Paulo',
    }).format(this.date)
  }

  get shortDate() {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      timeZone: 'America/Sao_Paulo',
    }).format(this.date)
  }
}

export class Countdown {
  constructor(targetDate) {
    this.targetDate = targetDate
  }

  getParts(now = new Date()) {
    const distance = Math.max(0, this.targetDate.getTime() - now.getTime())
    const seconds = Math.floor(distance / 1000)
    return {
      days: Math.floor(seconds / 86400),
      hours: Math.floor((seconds % 86400) / 3600),
      minutes: Math.floor((seconds % 3600) / 60),
      seconds: seconds % 60,
    }
  }
}
