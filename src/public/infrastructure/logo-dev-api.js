/**
 * @summary Logo provider API utility for public layout branding.
 * @author u20241c998 - Jennifer Riveros Vera
 */

const logoDevApiUrl = import.meta.env.VITE_LOGO_DEV_API_URL || 'https://img.logo.dev'
const formulaOneDomain = import.meta.env.VITE_FORMULA_ONE_DOMAIN || 'formula1.com'
const logoDevToken = import.meta.env.VITE_LOGO_DEV_TOKEN || ''

export class LogoDevApi {
    static getFormulaOneLogoUrl() {
        const queryParams = new URLSearchParams({
            size: '64',
            format: 'png'
        })

        if (logoDevToken) {
            queryParams.append('token', logoDevToken)
        }

        return `${logoDevApiUrl}/${formulaOneDomain}?${queryParams.toString()}`
    }

    static getFallbackLogoUrl() {
        return '/favicon.ico'
    }
}