/**
 * Extract parameter value from a given URL string.
 * @param {string} parameter - The name of the parameter to search.
 * @param {string} url - The URL string to parse.
 * @returns {string} The parameter value or empty string.
 */
const getUrlStringParam = function (parameter, url) {
  if (!url) return '';
  // Match parameter in query string securely
  const regex = new RegExp('[?&]' + parameter + '=([^&#]*)', 'i');
  const results = regex.exec(url);
  return results ? decodeURIComponent(results[1]) : '';
};

export default getUrlStringParam;
