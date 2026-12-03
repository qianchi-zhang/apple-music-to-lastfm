import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const engine = vm.createContext({});
const worker = readFileSync(
  new URL("./worker-fixed.js", import.meta.url),
  "utf8",
);
vm.runInContext(
  worker.replace(
    /export\s*\{\s*ScrobbleCoordinator,\s*index_default as default\s*\};\s*$/,
    "",
  ),
  engine,
);
const source = {
  artist: "顺子",
  name: "来源曲名",
  album: "来源专辑",
  album_artist: "顺子",
  _apple_artist_ids: ["14815551"],
  _apple_artist_names: ["顺子"],
  _is_source_storefront: true,
  _apple_storefront: "cn",
  _apple_album_id: "album",
  _apple_album_upc: "upc",
  catalog_id: "track",
  isrc: "source-recording",
  duration_ms: 200000,
  _apple_release_date: "1997-01-01",
  _apple_album_track_count: 10,
  _apple_track_number: 2,
};
source._artist_region_evidence = engine.applyShunzaNativeRegionPolicy(
  source,
  null,
);
const native = {
  ...source,
  _is_source_storefront: false,
  _apple_storefront: "tw",
  _metadata_source: "zh-Hant-TW",
  artist: "順子",
  name: "當地曲名",
  album: "當地專輯",
  album_artist: "順子",
  _apple_release_equivalence_requires_musicbrainz: false,
};
const mapped = { ...source, mbid: "recording", timestamp: 12345 };
const apply = (...candidates) =>
  engine.applyShunzaNativeFieldsOverride(mapped, [source, ...candidates]);
const verified = apply(native);
assert.equal(verified.name, native.name);
assert.equal(verified.album, native.album);
assert.equal(verified.mbid, mapped.mbid);
assert.equal(verified.timestamp, mapped.timestamp);
assert.equal(apply({ ...native, _apple_album_upc: null }).name, mapped.name);
assert.equal(
  apply(native, { ...native, album: "Conflicting album" }).album,
  mapped.album,
);
assert.equal(
  apply({ ...native, _apple_genre_names: ["Classical"] }).artist,
  mapped.artist,
);
