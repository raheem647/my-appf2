export const wtGetFromQueryString = (qs, key, defaultVal) => {
  const arr = wtParseQueryString(qs);
  return arr[key] || defaultVal || '';
};

export const wtParseQueryString = (qs) => {
  // Make sure its a valid value to parse
  if (!qs) {
    return {};
  }

  // Remove leading question mark
  if ('?' === qs.substring(0, 1)) {
    qs = qs.substring(1);
  }

  // Split by &
  const parts = qs.split('&');

  // Loop on parts
  const out = {};
  for (const part of parts) {
    if ('' === part) {
      continue;
    }
    const parts2 = part.split('=', 2);
    if (parts2[0] !== '') {
      out[parts2[0]] = parts2[1];
    }
  }

  return out;
};

export const wtQueryStringHas = (qs, key) => {
  const arr = wtParseQueryString(qs);
  return arr.hasOwnProperty(key);
}

export const wtGetFromQueryStringObj = (qs) => {
  const arr = wtParseQueryString(qs);
  return arr;
};
