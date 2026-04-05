import { Image } from "@/components/ui/image"

export default function TestImagePage() {
  return (
    <div className="p-10 space-y-8 bg-background min-h-screen text-foreground">
      <h1 className="text-3xl font-bold">Image Component Test</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <h2 className="text-xl font-semibold">Valid Image (Normal)</h2>
          <Image 
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80" 
            alt="Valid Image"
            className="rounded-lg aspect-video"
          />
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-semibold">Invalid Image (Fallback)</h2>
          <Image 
            src="https://invalid-url-example.com/not-found.jpg" 
            alt="Invalid Image"
            className="rounded-lg aspect-video"
          />
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-semibold">Large Image (Loading Skeleton)</h2>
          <Image 
            src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=4000&q=80" 
            alt="Large Image"
            className="rounded-lg aspect-video"
          />
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-semibold">Custom Aspect Ratio</h2>
          <Image 
            src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&q=80" 
            alt="Portrait"
            className="rounded-lg aspect-[3/4] w-64"
          />
        </div>
      </div>
    </div>
  )
}
