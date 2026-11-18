import { Text, TouchableOpacity, TouchableOpacityProps } from 'react-native'

interface BtnProps extends TouchableOpacityProps {
  label: string
  variant?: 'primary' | 'dark' | 'outline'
  textClassName?: string
}

const variants = {
  primary: { box: 'bg-brand', text: 'text-white' },
  dark: { box: 'bg-ink', text: 'text-white' },
  outline: { box: 'bg-white border border-gray-200', text: 'text-ink' },
}

export default function Button({
  label,
  variant = 'primary',
  className = '',
  textClassName = '',
  ...props
}: BtnProps) {
  const style = variants[variant]

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      className={`h-11 w-full items-center justify-center rounded-lg ${style.box} ${className}`}
      {...props}
    >
      <Text
        className={`font-inter text-sm font-normal text-center ${style.text} ${textClassName}`}
      >
        {label}
      </Text>
    </TouchableOpacity>
  )
}