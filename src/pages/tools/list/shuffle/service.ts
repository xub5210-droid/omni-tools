export type SplitOperatorType = 'symbol' | 'regex';

const MAX_REGEX_SEPARATOR_LENGTH = 100;
const NESTED_QUANTIFIER_PATTERN = /\((?:[^()\\]|\\.)*[+*](?:[^()\\]|\\.)*\)\s*(?:[+*?]|\{\d+,?\d*\})/;

// function that randomize the array
function shuffleArray(array: string[]): string[] {
  const shuffledArray = array.slice(); // Create a copy of the array
  for (let i = shuffledArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
  }
  return shuffledArray;
}

export function validateRegexSeparator(separator: string): void {
  if (separator.length > MAX_REGEX_SEPARATOR_LENGTH) {
    throw new Error(
      `Regex separator is too long. Maximum length is ${MAX_REGEX_SEPARATOR_LENGTH} characters.`
    );
  }

  if (NESTED_QUANTIFIER_PATTERN.test(separator)) {
    throw new Error('Regex separator contains unsafe nested quantifiers.');
  }
}

export function shuffleList(
  splitOperatorType: SplitOperatorType,
  input: string,
  splitSeparator: string,
  joinSeparator: string,
  length?: number //  "?" is to handle the case the user let the input blank
): string {
  let array: string[];
  let shuffledArray: string[];
  switch (splitOperatorType) {
    case 'symbol':
      array = input.split(splitSeparator);
      break;
    case 'regex':
      validateRegexSeparator(splitSeparator);
      array = input.split(new RegExp(splitSeparator));
      break;
  }
  shuffledArray = shuffleArray(array);
  if (length !== undefined) {
    if (length <= 0) {
      throw new Error('Length value must be a positive number.');
    }
    return shuffledArray.slice(0, length).join(joinSeparator);
  }
  return shuffledArray.join(joinSeparator);
}
