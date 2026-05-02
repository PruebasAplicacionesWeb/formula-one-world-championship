/**
 * @summary Assembler for transforming OpenF1 driver resources into Driver entities.
 * @author u20241c998 - Jennifer Riveros Vera
 */

import { Driver } from '../domain/model/driver.entity'

export class DriverAssembler {
    static toEntityFromResource(resource) {
        return new Driver({
            broadcastName: resource.broadcast_name,
            countryCode: resource.country_code,
            firstName: resource.first_name,
            lastName: resource.last_name,
            driverNumber: resource.driver_number,
            teamColour: resource.team_colour,
            teamName: resource.team_name,
            nameAcronym: resource.name_acronym,
            headshotUrl: resource.headshot_url
        })
    }

    static toEntitiesFromResponse(response) {
        return response.map((resource) => this.toEntityFromResource(resource))
    }
}