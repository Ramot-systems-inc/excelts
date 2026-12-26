/*
 * Stand-in for modules that are bundled only because a dependency requires
 * them at load time, on code paths this library never takes:
 *
 *   fs-extra           unzipper's Extract() / directory.extract() -- extract to disk
 *   @aws-sdk/client-s3 unzipper's Open.s3_v3()                    -- read a zip from S3
 *   glob               archiver-utils' file expansion             -- archive a glob
 *   readdir-glob       archiver's directory() / glob()            -- archive a folder
 *
 * The file system ones make Turbopack trace the whole consuming project through
 * their dynamic `path.resolve` / `fs` calls. The S3 client is a package unzipper
 * doesn't even depend on: its users install it themselves.
 *
 * Loading this module is harmless, but calling or constructing anything on it
 * throws, naming the module, rather than failing later with "x is not a function".
 */

/** A module that loads, reads as callable and constructible, and throws once anything is used. */
export function unreachable(name: string): unknown {
  // A `function`, not an arrow: only a constructible target lets the proxy
  // trap `new`, which is how a class from one of these would be used.
  function fail(): never {
    throw new Error(
      `@ramot-systems-inc/excelts: '${name}' is not bundled. This library never calls it; ` +
        "if you reached this, please open an issue with the stack trace.",
    );
  }
  // Every property is the stub again, so `require("fs-extra").ensureDir` loads
  // fine and fails with this message only once something calls it.
  const stub: unknown = new Proxy(fail, {
    apply: fail,
    construct: fail,
    get: (_target, prop) => (prop === "__esModule" ? false : stub),
  });
  return stub;
}
