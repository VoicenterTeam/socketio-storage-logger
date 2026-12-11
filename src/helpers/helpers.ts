export function removeLogsByKeys (logs: string, keysToReset: string[]) {
    const allLogs = JSON.parse(logs)
    keysToReset.forEach((key: string) => delete allLogs[key])
    return allLogs
}

export function parseLogObject (value: unknown) {
    if (typeof value === 'object' && value !== null) {
        return value
    }

    try {
        return JSON.parse(value as string)
    } catch (error) {
        return { extraData: value }
    }
}

/**
 * Returns the log Body as a string, or undefined when there is nothing to send.
 * Strings are kept as they are; objects, arrays, numbers and booleans are
 * JSON-stringified; null, undefined and values that can't be stringified give undefined.
 */
export function stringifyBody (body: unknown): string | undefined {
    if (typeof body === 'string') {
        return body
    }

    if (body === null || body === undefined) {
        return undefined
    }

    try {
        return JSON.stringify(body)
    } catch (error) {
        return undefined
    }
}

export function getOSString (userAgent: string) {
    const osRegex = /\(([^)]+)\)/ // Matches text within parentheses
    const match = userAgent.match(osRegex)
    if (match && match[1]) {
        const parts = match[1].split(';')
        for (let part of parts) {
            part = part.trim()
            if (part.startsWith('Windows') || part.startsWith('Macintosh') || part.startsWith('Linux')) {
                return part
            }
        }
    }
    return 'Unknown'
}
