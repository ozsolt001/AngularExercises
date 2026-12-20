import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EntropyService {
    calculatePasswordEntropy(password: string): number {
        const symbolMatchers = [
            {
                regex: /(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])^[a-zA-Z0-9]+$/,
                entropy: entropyPerSymbol.caseSensitiveAlphanumeric,
            },
            { regex: /^[ -~]+$/, entropy: entropyPerSymbol.asciiPrintable }, // Printable ASCII
            { regex: /^[\x20-\xFF]+$/, entropy: entropyPerSymbol.extendedAscii }, // Extended ASCII
        ];

        // Find the first matching symbol set
        const matchingSet = symbolMatchers.find((set) => set.regex.test(password));

        // Determine the character set size based on the unique characters in the password
        const uniqueChars = new Set(password.split(''));
        const uniqueCharCount = uniqueChars.size;

        // If no match is found, assume binary (ASCII character set) entropy
        const entropyValue = matchingSet
            ? matchingSet.entropy
            : entropyPerSymbol.binary;

        // Calculate the entropy using the formula H = log₂(N) * L, where N is the number of unique characters
        const baseEntropy = Math.log2(uniqueCharCount) * password.length;

        // Return the final entropy value
        return baseEntropy;
    }
}
