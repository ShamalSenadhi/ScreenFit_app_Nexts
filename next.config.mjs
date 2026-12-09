const headers = [{ key: "Permissions-Policy", value: "camera=(self), microphone=(), geolocation=()" }, { key: "X-Content-Type-Options", value: "nosniff" }, { key: "Referrer-Policy", value: "same-origin" }, { key: "X-Frame-Options", value: "DENY" }];
export default { reactStrictMode: false, async headers() { return [{ source: "/(.*)", headers }]; } };
