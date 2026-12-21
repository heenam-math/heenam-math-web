import { createContext, useContext } from 'react'

type FormFieldContextValue = {
  /** 도움말·오류 문장의 id (입력창 aria-describedby) */
  describedById?: string
  invalid: boolean
}

export const FormFieldContext = createContext<FormFieldContextValue>({ invalid: false })

export function useFormField() {
  return useContext(FormFieldContext)
}
