import { ErrorResponse } from '#/interfaces/api-client.dto'
import { AxiosError } from 'axios'

export type ApiError = AxiosError<ErrorResponse>
