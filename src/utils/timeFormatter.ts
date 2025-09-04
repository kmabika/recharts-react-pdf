import { format, toZonedTime } from 'date-fns-tz';

export const convertDateTimeToUTC = (dateTime: string | Date, displayFormat: string): string => {
    const date = new Date(dateTime);
    if (isNaN(date.getTime())) {
        return 'Invalid Date';
    }
    const zonedDate = toZonedTime(date, 'UTC');
    return format(zonedDate, displayFormat, { timeZone: 'UTC' });
}
