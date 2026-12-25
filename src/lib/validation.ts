export const COMMON_EMAIL_TYPOS: Record<string, string> = {
	'gmai.com': 'gmail.com',
	'gmial.com': 'gmail.com',
	'gmal.com': 'gmail.com',
	'gamil.com': 'gmail.com',
	'gnail.com': 'gmail.com',
	'gmaill.com': 'gmail.com',
	'gmail.co': 'gmail.com',
	'gmail.con': 'gmail.com',
	'gmail.cm': 'gmail.com',
	'gmail.om': 'gmail.com',
	'gmail.cmo': 'gmail.com',
	'yaho.com': 'yahoo.com',
	'yahooo.com': 'yahoo.com',
	'yahoo.co': 'yahoo.com',
	'yahoo.con': 'yahoo.com',
	'yhoo.com': 'yahoo.com',
	'hotmial.com': 'hotmail.com',
	'hotmal.com': 'hotmail.com',
	'hotmai.com': 'hotmail.com',
	'hotmail.con': 'hotmail.com',
	'hotmail.co': 'hotmail.com',
	'outlok.com': 'outlook.com',
	'outllok.com': 'outlook.com',
	'outlook.con': 'outlook.com',
	'outlook.co': 'outlook.com',
	'iclod.com': 'icloud.com',
	'icoud.com': 'icloud.com',
	'icloud.con': 'icloud.com',
	'rediffmai.com': 'rediffmail.com',
	'redifmail.com': 'rediffmail.com',
	'rediffmail.con': 'rediffmail.com'
};

export interface PasswordChecks {
	minLength: boolean;
	hasUpper: boolean;
	hasLower: boolean;
	hasNumber: boolean;
	hasSpecial: boolean;
	noSpaces: boolean;
}

export function validateFullName(value: string): string | null {
	const cleaned = value.trim();
	if (!cleaned) return 'Full name is required.';
	if (cleaned.length < 2) return 'Full name must be at least 2 characters.';
	if (cleaned.length > 120) return 'Full name must be at most 120 characters.';
	if (!/^[A-Za-z][A-Za-z\s.'-]{1,119}$/.test(cleaned)) {
		return "Full name can only contain letters, spaces, '.', \"'\", and '-'.";
	}
	return null;
}

export function validateEmail(value: string): string | null {
	const cleaned = value.trim().toLowerCase();
	if (!cleaned) return 'Email address is required.';
	if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(cleaned)) {
		return 'Please enter a valid email address.';
	}
	const domain = cleaned.split('@')[1];
	const suggestion = COMMON_EMAIL_TYPOS[domain];
	if (suggestion) {
		return `Invalid email domain — did you mean @${suggestion}?`;
	}
	return null;
}

export function validatePhone(value: string): string | null {
	const cleaned = value.trim();
	if (!cleaned) return 'Phone number is required.';

	const compact = cleaned.replace(/[\s\-()]/g, '');
	if (!/^\+?\d+$/.test(compact)) {
		return 'Phone number can only contain digits and an optional leading +.';
	}

	let subscriberDigits = '';
	if (compact.startsWith('+91')) {
		subscriberDigits = compact.slice(3);
		if (!/^[6-9]\d{9}$/.test(subscriberDigits)) {
			return 'Enter a valid 10-digit Indian mobile number starting with 6–9.';
		}
	} else if (!compact.startsWith('+') && compact.length === 12 && compact.startsWith('91')) {
		subscriberDigits = compact.slice(2);
		if (!/^[6-9]\d{9}$/.test(subscriberDigits)) {
			return 'Enter a valid 10-digit Indian mobile number starting with 6–9.';
		}
	} else if (!compact.startsWith('+')) {
		subscriberDigits = compact;
		if (!/^[6-9]\d{9}$/.test(subscriberDigits)) {
			return 'Enter a valid 10-digit mobile number starting with 6–9 (or include country code like +1...).';
		}
	} else {
		if (!/^\+[1-9]\d{7,14}$/.test(compact)) {
			return 'Enter a valid international phone number (e.g. +14155552671).';
		}
		subscriberDigits = compact.slice(1);
	}

	if (/^(\d)\1+$/.test(subscriberDigits)) {
		return 'Please enter a real phone number.';
	}

	return null;
}

export function getPasswordChecks(password: string): PasswordChecks {
	return {
		minLength: password.length >= 8,
		hasUpper: /[A-Z]/.test(password),
		hasLower: /[a-z]/.test(password),
		hasNumber: /\d/.test(password),
		hasSpecial: /[^A-Za-z0-9\s]/.test(password),
		noSpaces: password.length > 0 && !/\s/.test(password)
	};
}

export function validatePassword(password: string): string | null {
	if (!password) return 'Password is required.';
	if (password.length > 128) return 'Password must be at most 128 characters.';
	const checks = getPasswordChecks(password);
	if (!checks.minLength) return 'Password must be at least 8 characters long.';
	if (!checks.noSpaces) return 'Password cannot contain spaces.';
	if (!checks.hasUpper) return 'Password must include at least one uppercase letter.';
	if (!checks.hasLower) return 'Password must include at least one lowercase letter.';
	if (!checks.hasNumber) return 'Password must include at least one number.';
	if (!checks.hasSpecial) return 'Password must include at least one special character (e.g. @, #, $, !).';
	return null;
}
