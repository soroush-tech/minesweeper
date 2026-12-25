import { isAxiosError } from 'axios'

export const isNotFound = (error: unknown): boolean =>
  isAxiosError(error) && error.response?.status === 404
