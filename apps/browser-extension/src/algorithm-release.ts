/** The frontend only operates the frozen release packaged with this extension. */
export const algorithmVersion = "0.3.128";
export const algorithmHash =
  "9b696e40e06b2c01691e15a66bcaa2e0c8888b5c9302f0bae665ae0e8dc463ba";

/** Accepted solely while authenticating an explicit update of an owned instance. */
export const previousAlgorithm = {
  version: "0.3.106",
  hash: "92ce26f40fb253dbd98a4a9d9a1469847060b0d186d36beefaa99f170ec2ebe5",
} as const;

export const upgradeableAlgorithms = [
  previousAlgorithm,
  {
    version: "0.3.111",
    hash: "531b2090c8a640c059cf0f713c53192099ee3a9da1f25243df39622ada3a2794",
  },
] as const;

export function isPreviousAlgorithm(version: string, hash: string) {
  return upgradeableAlgorithms.some(
    (release) => release.version === version && release.hash === hash,
  );
}
