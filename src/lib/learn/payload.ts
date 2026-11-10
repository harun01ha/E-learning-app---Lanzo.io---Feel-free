import config from "@payload-config";
import { getPayload } from "payload";

/** The CMS, read on the server through Payload's local API. */
export function cms() {
  return getPayload({ config });
}
