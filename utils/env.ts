function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable "${name}". See .env.example.`);
  }
  return value;
}

export const env = {
  get baseUrl() {
    return required('BASE_URL');
  },
  get apiUrl() {
    return required('API_URL');
  },
  get user() {
    return { email: required('USER_EMAIL'), password: required('USER_PASSWORD') };
  },
};
