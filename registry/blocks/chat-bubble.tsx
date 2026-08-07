import { Bubble, BubbleContent } from "@/components/ui/bubble"
import {
  type ChatBubbleProps,
  type ChatBubbleContentProps,
} from "./chat-bubble-helpers"

export function ChatBubble({
  variant = "default",
  align = "start",
  className,
  ...props
}: ChatBubbleProps) {
  return (
    <Bubble data-slot="chat-bubble" variant={variant} align={align} className={className} {...props} />
  )
}

export function ChatBubbleContent({
  className,
  ...props
}: ChatBubbleContentProps) {
  return <BubbleContent data-slot="chat-bubble-content" className={className} {...props} />
}
