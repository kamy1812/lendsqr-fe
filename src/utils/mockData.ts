import type { User, UserStatus } from '@/types'

const firstNames = ['Adaeze', 'Chukwuemeka', 'Ngozi', 'Olumide', 'Amaka', 'Biodun', 'Chisom', 'Emeka', 'Funmi', 'Grace', 'Hassan', 'Ibrahim', 'Josephine', 'Kemi', 'Lawal', 'Musa', 'Ngozi', 'Ola', 'Precious', 'Quincy', 'Rashida', 'Samuel', 'Taiwo', 'Uche', 'Victoria', 'Wale', 'Xena', 'Yemi', 'Zara', 'Ade', 'Bola', 'Chibundo', 'Damilola', 'Efua']
const lastNames = ['Adewale', 'Bakare', 'Chukwu', 'Dada', 'Eze', 'Fagbemi', 'Gbenga', 'Hassan', 'Ike', 'James', 'Kalu', 'Lawal', 'Musa', 'Nwachukwu', 'Obi', 'Peters', 'Quadri', 'Raji', 'Sule', 'Tunde', 'Ugo', 'Vandu', 'Williams', 'Xavi', 'Yusuf', 'Zulu']
const organizations = ['Lendsqr', 'Irorun', 'Lendstar', 'Paystack', 'Flutterwave', 'Kuda Bank', 'Moniepoint', 'Opay', 'PalmCredit', 'FairMoney']
const statuses: UserStatus[] = ['active', 'inactive', 'pending', 'blacklisted']
const statusWeights = [0.4, 0.3, 0.2, 0.1] // weighted distribution
const genders = ['Male', 'Female']
const educationLevels = ['B.Sc', 'M.Sc', 'HND', 'OND', 'Ph.D', 'SSCE']
const employmentStatuses = ['Employed', 'Self-Employed', 'Unemployed', 'Student']
const sectors = ['FinTech', 'Healthcare', 'Education', 'Technology', 'Manufacturing', 'Agriculture', 'Retail', 'Government']
const relationships = ['Spouse', 'Parent', 'Sibling', 'Friend', 'Colleague', 'Neighbor']

function weightedRandom<T>(items: T[], weights: number[]): T {
  const total = weights.reduce((a, b) => a + b, 0)
  let rand = Math.random() * total
  for (let i = 0; i < items.length; i++) {
    rand -= weights[i]
    if (rand <= 0) return items[i]
  }
  return items[items.length - 1]
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function randomDate(start: Date, end: Date): string {
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
  return date.toISOString()
}

function generateNigerianPhone(): string {
  const prefixes = ['0703', '0706', '0803', '0806', '0810', '0813', '0816', '0703', '0815', '0905', '0908']
  return `${randomFrom(prefixes)}${randomInt(1000000, 9999999)}`
}

export function generateMockUsers(count: number = 500): User[] {
  return Array.from({ length: count }, (_, index) => {
    const firstName = randomFrom(firstNames)
    const lastName = randomFrom(lastNames)
    const username = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${randomInt(1, 999)}`
    const email = `${username}@${randomFrom(['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'lendsqr.com'])}`
    const guarantorFirstName = randomFrom(firstNames)
    const guarantorLastName = randomFrom(lastNames)

    const minIncome = randomInt(50000, 200000)
    const maxIncome = minIncome + randomInt(50000, 300000)

    return {
      id: `user_${String(index + 1).padStart(5, '0')}`,
      organization: randomFrom(organizations),
      username,
      email,
      phoneNumber: generateNigerianPhone(),
      dateJoined: randomDate(new Date('2019-01-01'), new Date('2024-01-01')),
      status: weightedRandom(statuses, statusWeights),
      accountBalance: `₦${(randomInt(1000, 5000000) / 100).toFixed(2)}`,
      accountNumber: String(randomInt(1000000000, 9999999999)),
      tier: randomInt(1, 3),
      profile: {
        firstName,
        lastName,
        phoneNumber: generateNigerianPhone(),
        avatar: `https://i.pravatar.cc/150?u=${email}`,
        gender: randomFrom(genders),
        bvn: String(randomInt(10000000000, 99999999999)),
        address: `${randomInt(1, 200)} ${randomFrom(['Adeola Odeku', 'Admiralty Way', 'Akin Adesola', 'Bishop Aboyade Cole', 'Kingsway Road', 'Glover Road', 'Victoria Arobieke'])} St, ${randomFrom(['Lagos', 'Abuja', 'Port Harcourt', 'Ibadan', 'Kano', 'Enugu'])}`,
        currency: 'NGN',
      },
      guarantor: {
        firstName: guarantorFirstName,
        lastName: guarantorLastName,
        phoneNumber: generateNigerianPhone(),
        gender: randomFrom(genders),
        address: `${randomInt(1, 200)} ${randomFrom(['Allen Avenue', 'Opebi Road', 'Toyin Street', 'CMD Road', 'Oregun Road'])}, ${randomFrom(['Ikeja', 'Lekki', 'Victoria Island', 'Ikoyi'])}`,
        relationship: randomFrom(relationships),
      },
      education: {
        level: randomFrom(educationLevels),
        employmentStatus: randomFrom(employmentStatuses),
        sector: randomFrom(sectors),
        duration: `${randomInt(1, 10)} years`,
        officeEmail: `${username}@${randomFrom(['company.com', 'work.ng', 'corporate.ng', 'business.com'])}`,
        monthlyIncome: [`₦${minIncome.toLocaleString()}.00`, `₦${maxIncome.toLocaleString()}.00`],
        loanRepayment: `₦${randomInt(5000, 50000).toLocaleString()}.00`,
      },
      socials: {
        twitter: `@${username}`,
        facebook: `${firstName} ${lastName}`,
        instagram: `@${username.replace('.', '_')}`,
      },
    }
  })
}

// Singleton: generate once and cache
let cachedUsers: User[] | null = null

export function getMockUsers(): User[] {
  if (!cachedUsers) {
    cachedUsers = generateMockUsers(500)
  }
  return cachedUsers
}
