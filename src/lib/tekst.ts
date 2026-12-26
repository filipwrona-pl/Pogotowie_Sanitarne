// Jednoliterowe słowa („z”, „i”, „w”) trzymają się następnego, żeby nie zostawały na końcu linii.
export const bezSierot = (tekst: string) => tekst.replace(/(?<=^|\s)([aiouwz]) /gi, "$1\u00a0");
