import { describe, expect, it } from 'vitest';
import { convertJsonToXml } from './service';

const defaultOptions: Parameters<typeof convertJsonToXml>[1] = {
  indentationType: 'none',
  addMetaTag: false
};

describe('convertJsonToXml', () => {
  it('sanitizes JSON keys into valid XML tag names', () => {
    const result = convertJsonToXml(
      JSON.stringify({
        'hello world': 'value',
        '1st place': 'gold',
        'a<b': 'escaped'
      }),
      defaultOptions
    );

    expect(result).toBe(
      '<root><hello_world>value</hello_world><_1st_place>gold</_1st_place><a_b>escaped</a_b></root>'
    );
  });

  it('sanitizes nested object and array item keys', () => {
    const result = convertJsonToXml(
      JSON.stringify({
        'user profile': {
          'display name': 'Ada'
        },
        rows: [{ 'first value': 1 }]
      }),
      defaultOptions
    );

    expect(result).toBe(
      '<root><user_profile><display_name>Ada</display_name></user_profile><rows><first_value>1</first_value></rows></root>'
    );
  });

  it('escapes XML text values', () => {
    const result = convertJsonToXml(
      JSON.stringify({ message: '5 < 6 & "yes"' }),
      defaultOptions
    );

    expect(result).toBe(
      '<root><message>5 &lt; 6 &amp; &quot;yes&quot;</message></root>'
    );
  });

  it('throws a clear error when JSON nesting is too deep', () => {
    let value: unknown = 'leaf';
    for (let i = 0; i < 101; i++) {
      value = { child: value };
    }

    expect(() =>
      convertJsonToXml(JSON.stringify(value), defaultOptions)
    ).toThrow('JSON nesting exceeds maximum depth of 100');
  });
});
