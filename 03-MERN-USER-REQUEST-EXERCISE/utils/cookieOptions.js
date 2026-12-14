const getMaxAge = () => {
  const value = process.env.JWT_EXPIRES_IN || "1d";
  const match = /^(\d+)(s|m|h|d)?$/.exec(value);
  if (!match) return 24 * 60 * 60 * 1000;

  const amount = Number(match[1]);
  const unit = match[2] || "ms";
  const multipliers = {
    ms: 1,
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000
  };
  return amount * multipliers[unit];
};

const cookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  maxAge: getMaxAge(),
  path: "/"
});

module.exports = { cookieOptions, getMaxAge };
