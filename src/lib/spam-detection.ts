import { z } from "zod";

/**
 * Spam detection utilities for contact form submissions
 */

// Common disposable email domains
const DISPOSABLE_EMAIL_DOMAINS = [
  "tempmail.com",
  "throwaway.email",
  "guerrillamail.com",
  "10minutemail.com",
  "mailinator.com",
  "fakeinbox.com",
  "trashmail.com",
  "getnada.com",
  "temp-mail.org",
  "dispostable.com",
];

// Spam keywords commonly found in spam messages
const SPAM_KEYWORDS = [
  "cryptocurrency",
  "bitcoin investment",
  "earn money fast",
  "click here now",
  "limited time offer",
  "act now",
  "free money",
  "casino",
  "lottery winner",
  "nigerian prince",
  "wire transfer",
];

/**
 * Check if text contains too many consonant clusters (gibberish indicator)
 */
function hasExcessiveConsonantClusters(text: string): boolean {
  // Pattern: 4+ consecutive consonants (excluding common patterns like "ngth")
  const consonantClusterPattern = /[bcdfghjklmnpqrstvwxyz]{5,}/i;
  return consonantClusterPattern.test(text);
}

/**
 * Check if text has very low vowel ratio (gibberish indicator)
 */
function hasLowVowelRatio(text: string): boolean {
  const letters = text.replace(/[^a-zA-Z]/g, "");
  if (letters.length < 5) return false;

  const vowels = letters.replace(/[^aeiouAEIOU]/g, "");
  const vowelRatio = vowels.length / letters.length;

  // Normal English text has ~38% vowels, gibberish often has <15%
  return vowelRatio < 0.15;
}

/**
 * Check if text appears to be random characters
 */
function isRandomText(text: string): boolean {
  // Check for mixed case without word boundaries (e.g., "npInEEbLFDwkmzopxpCIsG")
  const mixedCaseNoSpaces = /^[A-Za-z]+$/.test(text) &&
    /[a-z]/.test(text) &&
    /[A-Z]/.test(text) &&
    !/\s/.test(text) &&
    text.length > 10;

  if (mixedCaseNoSpaces) {
    // Count case transitions (random text has many)
    let transitions = 0;
    for (let i = 1; i < text.length; i++) {
      const prevUpper = text[i - 1] === text[i - 1].toUpperCase();
      const currUpper = text[i] === text[i].toUpperCase();
      if (prevUpper !== currUpper) transitions++;
    }
    // High transition ratio indicates random text
    if (transitions / text.length > 0.3) return true;
  }

  return false;
}

/**
 * Check if name looks legitimate
 */
function isValidName(name: string): boolean {
  // Name should have at least one space (first + last) or be a reasonable single name
  const trimmed = name.trim();

  // Check for gibberish patterns
  if (hasExcessiveConsonantClusters(trimmed)) return false;
  if (hasLowVowelRatio(trimmed)) return false;
  if (isRandomText(trimmed)) return false;

  // Name should contain mostly letters and spaces
  const validNamePattern = /^[a-zA-Z\s\-'.]+$/;
  if (!validNamePattern.test(trimmed)) return false;

  // Single word names are OK if short and pronounceable
  if (!trimmed.includes(" ") && trimmed.length > 15) return false;

  return true;
}

/**
 * Check if message content looks legitimate
 */
function isValidMessage(message: string): boolean {
  const words = message.trim().split(/\s+/);

  // Message should have multiple words
  if (words.length < 3) return false;

  // Check each word for gibberish
  const gibberishWords = words.filter(
    (word) =>
      word.length > 4 &&
      (hasExcessiveConsonantClusters(word) ||
        hasLowVowelRatio(word) ||
        isRandomText(word))
  );

  // If more than 30% of significant words are gibberish, reject
  const significantWords = words.filter((w) => w.length > 4);
  if (
    significantWords.length > 0 &&
    gibberishWords.length / significantWords.length > 0.3
  ) {
    return false;
  }

  return true;
}

/**
 * Check if subject looks legitimate
 */
function isValidSubject(subject: string): boolean {
  if (hasExcessiveConsonantClusters(subject)) return false;
  if (hasLowVowelRatio(subject)) return false;
  if (isRandomText(subject)) return false;

  // Subject should have at least 2 words or be a short phrase
  const words = subject.trim().split(/\s+/);
  if (words.length === 1 && subject.length > 20) return false;

  return true;
}

/**
 * Check for spam keywords in content
 */
function containsSpamKeywords(text: string): boolean {
  const lowerText = text.toLowerCase();
  return SPAM_KEYWORDS.some((keyword) => lowerText.includes(keyword));
}

/**
 * Check if email is from a disposable domain
 */
function isDisposableEmail(email: string): boolean {
  const domain = email.split("@")[1]?.toLowerCase();
  return DISPOSABLE_EMAIL_DOMAINS.includes(domain);
}

export interface SpamCheckResult {
  isSpam: boolean;
  reasons: string[];
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  honeypot?: string; // Hidden field - should always be empty
}

/**
 * Validate contact form submission for spam
 */
export function validateContactForm(data: ContactFormData): SpamCheckResult {
  const reasons: string[] = [];

  // Honeypot check - if filled, it's definitely a bot
  if (data.honeypot && data.honeypot.trim() !== "") {
    return { isSpam: true, reasons: ["Bot detected"] };
  }

  // Check name
  if (!isValidName(data.fullName)) {
    reasons.push("Invalid name format");
  }

  // Check email domain
  if (isDisposableEmail(data.email)) {
    reasons.push("Disposable email not allowed");
  }

  // Check subject
  if (!isValidSubject(data.subject)) {
    reasons.push("Invalid subject format");
  }

  // Check message
  if (!isValidMessage(data.message)) {
    reasons.push("Message appears to be spam");
  }

  // Check for spam keywords in all fields
  const allContent = `${data.fullName} ${data.subject} ${data.message}`;
  if (containsSpamKeywords(allContent)) {
    reasons.push("Contains spam keywords");
  }

  return {
    isSpam: reasons.length > 0,
    reasons,
  };
}

// Zod schema for server-side validation
export const contactFormSchema = z.object({
  fullName: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name too long"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  subject: z
    .string()
    .min(5, "Subject must be at least 5 characters")
    .max(200, "Subject too long"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message too long"),
  honeypot: z.string().optional(),
});
