"use client"

import * as React from "react"
import { ImageIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Skeleton } from "@/components/ui/skeleton"

interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallback?: React.ReactNode
  containerClassName?: string
}

const Image = React.forwardRef<HTMLImageElement, ImageProps>(
  ({ className, containerClassName, fallback, src, alt, ...props }, ref) => {
    const [isLoading, setIsLoading] = React.useState(true)
    const [isError, setIsError] = React.useState(false)

    const handleLoad = (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
      setIsLoading(false)
      props.onLoad?.(event)
    }

    const handleError = (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
      setIsLoading(false)
      setIsError(true)
      props.onError?.(event)
    }

    return (
      <div className={cn("relative overflow-hidden", containerClassName)}>
        {isLoading && (
          <Skeleton className="absolute inset-0 z-10 h-full w-full" />
        )}
        
        {isError ? (
          <div className={cn("flex h-full w-full items-center justify-center bg-muted text-muted-foreground", className)}>
            {fallback || <ImageIcon className="h-10 w-10 opacity-20" />}
          </div>
        ) : (
          <img
            ref={ref}
            src={src}
            alt={alt}
            className={cn(
              "h-full w-full object-cover transition-opacity duration-300",
              isLoading ? "opacity-0" : "opacity-100",
              className
            )}
            onLoad={handleLoad}
            onError={handleError}
            {...props}
          />
        )}
      </div>
    )
  }
)
Image.displayName = "Image"

export { Image }
