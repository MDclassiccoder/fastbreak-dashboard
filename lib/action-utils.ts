export type ActionResponse<T = null> = {
  success: boolean
  data?: T
  error?: string
}

export function successResponse<T>(data: T): ActionResponse<T> {
  return {
    success: true,
    data,
  }
}

export function errorResponse(error: string): ActionResponse<null> {
  return {
    success: false,
    error,
  }
}

export async function handleServerAction<T>(
  action: () => Promise<T>
): Promise<ActionResponse<T>> {
  try {
    const data = await action()
    return successResponse(data)
  } catch (error) {
    console.error('Server action error:', error)
    return errorResponse(
      error instanceof Error ? error.message : 'An unexpected error occurred'
    ) as ActionResponse<T>
  }
}