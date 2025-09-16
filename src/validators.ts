// Email validation
export function isEmail(value: string): boolean{
return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

// Phone validation
export function isPhone(value: string): boolean{
return /^\+?[1-9]\d{1,14}$/.test(value);
}

// URL validation
export function isURL(value: string): boolean{
return /^(https?:\/\/)?([\w\-])+\.{1}([a-zA-Z]{2,63})([\/\w\-.]*)*\/?$/.test(value);
}

// Date validation (YYYY-MM-DD)
export function isDate(value: string): boolean{
return /^\d{4}-\d{2}-\d{2}$/.test(value) && !isNaN(Date.parse(value));
}

// Credit Card validation (Luhn algorithm)
export function isCreditCard(value: string): boolean{
const sanitized = value.replace(/[\s-]/g, '');
if (!/^\d{13,19}$/.test(sanitized)) return false;

let sum = 0;
let shouldDouble = false;

for (let i = sanitized.length - 1; i >= 0; i--) {
let digit = parseInt(sanitized.charAt(i), 10);
if (shouldDouble) {
digit *= 2;
if (digit > 9) digit -= 9;
}
sum += digit;
shouldDouble = !shouldDouble;
}

return sum % 10 === 0;
}

// ZIP Code validation (US)
export function isZipCode(value: string): boolean{
return /^\d{5}(-\d{4})?$/.test(value);
}

// Strong Password validation
export function isStrongPassword(value: string): boolean{
return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(value);
}

// IPv4 validation
export function isIPv4(value: string): boolean{
return /^(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)){3}$/.test(value);
}

// IPv6 validation
export function isIPv6(value: string): boolean{
return /^(([0-9a-fA-F]{1,4}:){7}([0-9a-fA-F]{1,4}|:)|(([0-9a-fA-F]{1,4}:){1,7}:)|(([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4})|(([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2})|(([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3})|(([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4})|(([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5})|([0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6}))|(:((:[0-9a-fA-F]{1,4}){1,7}|:)))(%.+)?$/.test(value);
}

export function isEmpty(value: string): boolean {
    return value.trim().length === 0;
}