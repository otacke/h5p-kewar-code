/** Class for utility functions */
export default class Util {
  /**
   * Extend an array just like JQuery's extend.
   * @returns {object} Merged objects.
   */
  static extend() {
    for (let i = 1; i < arguments.length; i++) {
      for (let key in arguments[i]) {
        if (Object.prototype.hasOwnProperty.call(arguments[i], key)) {
          if (typeof arguments[0][key] === 'object' && typeof arguments[i][key] === 'object') {
            this.extend(arguments[0][key], arguments[i][key]);
          }
          else {
            arguments[0][key] = arguments[i][key];
          }
        }
      }
    }
    return arguments[0];
  }

  /**
   * Retrieve true string from HTML encoded string.
   * @param {string} input Input string.
   * @returns {string} Output string.
   */
  static htmlDecode(input) {
    const dparser = new DOMParser().parseFromString(input, 'text/html');
    return dparser.documentElement.textContent;
  }

  /**
   * Retrieve object with true strings from HTML encoded strings.
   * @param {object|string|number} elements Elements to decode.
   * @returns {object|string|number} Output elements.
   */
  static htmlDecodeDeep(elements) {
    if (typeof elements === 'string') {
      return Util.htmlDecode(elements);
    }
    else if (typeof elements === 'object') {
      for (let element in elements) {
        elements[element] = Util.htmlDecodeDeep(elements[element]);
      }
      return elements;
    }
    else {
      return elements;
    }
  }

  /**
   * Sanitize URL. Expects a plain string, i.e. HTML entities must be decoded already.
   * @param {string} input Input to sanitize.
   * @param {string[]} [allowedProtocols] Allowed protocols including the colon.
   * @returns {string|null} Normalized safe URL or null if invalid/not allowed.
   */
  static sanitizeURL(input, allowedProtocols = ['https:', 'http:']) {
    if (typeof input !== 'string' || input.trim() === '') {
      return null;
    }

    try {
      const url = new URL(input.trim(), document.baseURI);
      return allowedProtocols.includes(url.protocol) ? url.href : null;
    }
    catch {
      return null;
    }
  }
}
