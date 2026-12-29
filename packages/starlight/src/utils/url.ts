const HTTPProtocolRegEx = /^(?:https?:)?\/\//i;
const ProtocolRegEx = /^[a-z][a-z\d+.-]*:/i;

/** Check if a string is an absolute HTTP(S) or protocol-relative URL. */
export const isAbsoluteUrl = (link: string) => HTTPProtocolRegEx.test(link);

/** Check if a string contains a protocol (e.g., `http:`, `https:`, `mailto:`). */
export const hasProtocol = (link: string) => ProtocolRegEx.test(link);
