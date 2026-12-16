import { HttpError } from "../utils/http-error.js";

const METHODS_WITH_BODY = new Set(["POST", "PUT", "PATCH"]);

export function requireJson(req, res, next) {
  if (!METHODS_WITH_BODY.has(req.method)) {
    return next();
  }

  const contentLength = req.get("content-length");
  const transferEncoding = req.get("transfer-encoding");

  const hasBody =
    transferEncoding !== undefined || Number(contentLength ?? 0) > 0;

  if (!hasBody || req.is("application/json")) {
    return next();
  }

  return next(
    new HttpError(
      415,
      "Unsupported Media Type",
      "Content-Type must be application/json",
    ),
  );
}
