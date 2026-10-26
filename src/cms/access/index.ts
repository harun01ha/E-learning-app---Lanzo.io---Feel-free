import type { Access } from "payload";

// Content is edited and read through the admin only. The public site reads
// content on the server through Payload's local API, which decides what each
// visitor may see (published only, premium only for paying members).
export const isAdmin: Access = ({ req }) => Boolean(req.user);
