import crypto from "crypto";

const ALGO = "aes-256-gcm";
const IV_LENGTH = 12;

const getKey = () => {
  const rawKey = process.env.RTSP_ENC_KEY;
  if (!rawKey) {
    throw new Error("RTSP_ENC_KEY not defined");
  }

  let key: Buffer;
  if (/^[0-9a-fA-F]{64}$/.test(rawKey)) {
    key = Buffer.from(rawKey, "hex");
  } else {
    key = Buffer.from(rawKey, "base64");
  }

  if (key.length !== 32) {
    throw new Error("RTSP_ENC_KEY must be 32 bytes (base64 or hex)");
  }

  return key;
};

export const encryptRtspUrl = (plainText: string) => {
  const key = getKey();
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(ALGO, key, iv);

  const encrypted = Buffer.concat([
    cipher.update(plainText, "utf8"),
    cipher.final(),
  ]);
  const tag = cipher.getAuthTag();

  return {
    ciphertext: encrypted.toString("base64"),
    iv: iv.toString("base64"),
    tag: tag.toString("base64"),
  };
};

export const decryptRtspUrl = (ciphertext: string, iv: string, tag: string) => {
  const key = getKey();
  const decipher = crypto.createDecipheriv(
    ALGO,
    key,
    Buffer.from(iv, "base64")
  );
  decipher.setAuthTag(Buffer.from(tag, "base64"));

  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(ciphertext, "base64")),
    decipher.final(),
  ]);

  return decrypted.toString("utf8");
};
