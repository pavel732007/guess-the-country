export interface Country {
  options: string[]
  correctAnswer: string
  url: string
  userChoice: boolean
}

export async function getCountries(): Promise<Country | null> {
  try {
    const response = await fetch('https://flagcdn.com/en/codes.json')

    if (!response.ok) {
      throw new Error('Error no ok')
    }
    const regionNames = new Intl.DisplayNames(['ru'], { type: 'region' })

    const countriesData: Record<string, string> = await response.json()
    const entries = Object.entries(countriesData as Record<string, string>)
      .filter(([code]) => code.length === 2)
      .map(([code, name]): [string, string] => [
        code,
        regionNames.of(code.toUpperCase()) ?? name,
      ])

    for (let i = entries.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[entries[i], entries[j]] = [entries[j], entries[i]]
    }

    const FourCountry = entries.splice(0, 4)
    const correctAnswer = FourCountry[Math.floor(Math.random() * 4)]

    const randomFourCountry = FourCountry

    for (let i = randomFourCountry.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[randomFourCountry[i], randomFourCountry[j]] = [randomFourCountry[j], randomFourCountry[i]]
    }

    const result: Country = {
      options: randomFourCountry.map(([code, name]) => name),
      correctAnswer: correctAnswer[1],
      url: `https://flagcdn.com/w320/${correctAnswer[0]}.png`,
      userChoice: false,
    }
    return result
  } catch (error) {
    console.error(error)
    return null
  }
}
