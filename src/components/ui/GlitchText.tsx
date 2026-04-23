'use client'
import styles from './GlitchText.module.css'

interface Props {
  text: string
  tag?: 'h1' | 'h2' | 'h3' | 'span' | 'p'
  className?: string
}

export default function GlitchText({ text, tag: Tag = 'span', className = '' }: Props) {
  return (
    <Tag className={`${styles.glitch} ${className}`} data-text={text}>
      {text}
    </Tag>
  )
}
