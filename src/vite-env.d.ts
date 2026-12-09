/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CONTACT_PHONE?: string
  readonly VITE_CONTACT_EMAIL?: string
  readonly VITE_CONTACT_WHATSAPP?: string
  readonly VITE_ENQUIRY_ENDPOINT?: string
  readonly VITE_MAP_EMBED_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
