/** Lowercase a name for use mid-sentence, keeping acronyms such as DME, ABA, EMS and ASC in capitals. */
export const lowerName = (name: string) =>
  name
    .split(" ")
    .map((w) => (/^[A-Z]{2,}$/.test(w) ? w : w.toLowerCase()))
    .join(" ");
