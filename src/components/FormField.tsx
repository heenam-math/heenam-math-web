import { useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { cn } from './cn'
import { FormFieldContext, useFormField } from './formFieldContext'

export type FormFieldProps = {
  label: ReactNode
  /** 입력창 아래 도움말 */
  help?: ReactNode
  /** 오류 문장. 있으면 빨간 테두리 + 문장으로 함께 알린다(색만으로 알리지 않음) */
  error?: ReactNode
  /** Input 하나, 또는 Input + 옆 버튼(인증번호 받기 등)을 담은 줄 */
  children: ReactNode
  className?: string
}

/**
 * 라벨 + 입력창 + 도움말·오류 묶음. 라벨이 입력창을 감싸서 연결된다.
 * 입력창 옆 행동 버튼은 <div className="flex gap-2">로 같은 줄에 두고 variant="outline"을 쓴다.
 */
export function FormField({ label, help, error, children, className }: FormFieldProps) {
  const id = useId()
  const message = error ?? help
  const describedById = message !== undefined ? `${id}-desc` : undefined
  const invalid = error !== undefined

  return (
    <FormFieldContext value={{ describedById, invalid }}>
      <label className={cn('flex flex-col gap-1.5 text-[14px] font-medium', invalid && 'text-danger', className)}>
        {label}
        {children}
        {message !== undefined && (
          <span id={describedById} className={cn('text-caption font-normal', invalid ? 'text-danger' : 'text-ink-muted')}>
            {message}
          </span>
        )}
      </label>
    </FormFieldContext>
  )
}

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  /** FormField 밖에서 오류 상태를 직접 지정할 때 */
  invalid?: boolean
}

export function Input({ invalid, className, ...rest }: InputProps) {
  const field = useFormField()
  const isInvalid = invalid ?? field.invalid

  return (
    <input
      aria-invalid={isInvalid || undefined}
      aria-describedby={field.describedById}
      {...rest}
      className={cn(
        'min-w-0 font-sans font-normal text-[15px] text-ink bg-surface rounded-md',
        // 오류 시 테두리가 2px가 되므로 안쪽 여백을 1px 줄여 크기를 유지한다
        isInvalid ? 'border-2 border-danger px-[13px] py-3' : 'border border-border-strong px-3.5 py-[13px]',
        className,
      )}
    />
  )
}
