/**
 * @summary Driver entity for Formula One driver information.
 * @author u20241c998 - Jennifer Riveros Vera
 */

export class Driver {
    constructor({
                    broadcastName = '',
                    countryCode = '',
                    firstName = '',
                    lastName = '',
                    driverNumber = '',
                    teamColour = '',
                    teamName = '',
                    nameAcronym = '',
                    headshotUrl = ''
                }) {
        this.broadcastName = broadcastName
        this.countryCode = countryCode
        this.firstName = firstName
        this.lastName = lastName
        this.driverNumber = driverNumber
        this.teamColour = teamColour
        this.teamName = teamName
        this.nameAcronym = nameAcronym
        this.headshotUrl = headshotUrl
    }

    get fullName() {
        return `${this.firstName} ${this.lastName}`.trim()
    }

    get formulaOneUrl() {
        const formattedName = `${this.firstName}-${this.lastName}`.toLowerCase()
        return `https://www.formula1.com/en/drivers/${formattedName}`
    }
}